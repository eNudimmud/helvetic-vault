"""HTTP boundary. Public API never serialises database rows or accepts an owner ID."""

import hashlib
import hmac
import secrets
import sqlite3
import time
from urllib.parse import urlsplit

import pyotp
from console import change, overview
from engine import Problem, audit, connect, init, save, service, slots, write
from flask import Flask, g, jsonify, make_response, redirect, render_template, request
from notifications import ics, identify
from werkzeug.exceptions import HTTPException
from werkzeug.security import check_password_hash


def digest(value):
    return hashlib.sha256(value.encode()).hexdigest()


def create_app(cfg):
    app = Flask(__name__)
    app.config.update(
        MAX_CONTENT_LENGTH=16384, MAX_FORM_MEMORY_SIZE=16384, MAX_FORM_PARTS=40
    )
    init(cfg["DB"])
    u = urlsplit(cfg["SITE"])
    public = f"{u.scheme}://{u.netloc}"
    cookie = "hvSession" if cfg["LOCAL"] else "__Host-hvSession"

    def throttle(action, limit, seconds, value):
        now = int(time.time())
        rid = hmac.digest(
            cfg["SIGNING_KEY"].encode(), (action + "|" + value).encode(), "sha256"
        ).hex()
        with write(g.db):
            row = g.db.execute("SELECT * FROM limits WHERE id=?", (rid,)).fetchone()
            if not row or row["expires"] <= now:
                g.db.execute(
                    "INSERT OR REPLACE INTO limits VALUES(?,1,?)", (rid, now + seconds)
                )
            elif row["hits"] >= limit:
                raise Problem("limited", 429)
            else:
                g.db.execute("UPDATE limits SET hits=hits+1 WHERE id=?", (rid,))

    @app.context_processor
    def identity():
        return {"brand": cfg["BRAND"]}

    @app.before_request
    def before():
        g.db = connect(cfg["DB"])
        origin = request.headers.get("Origin")
        if request.path.startswith("/api/"):
            if origin and origin != public:
                raise Problem("forbidden", 403)
            if request.method == "OPTIONS":
                return "", 204
            throttle("api", 100, 60, request.remote_addr)
            if request.method == "POST":
                if origin != public or request.mimetype != "application/json":
                    raise Problem("forbidden", 403)
                g.body = request.get_json(silent=True)
                if not isinstance(g.body, dict):
                    raise Problem()
                throttle("submit", 15, 600, request.remote_addr)
        elif request.path.startswith("/admin/"):
            if request.method == "POST" and origin != cfg["ADMIN_ORIGIN"]:
                raise Problem("forbidden", 403)
            if request.path == "/admin/login":
                throttle("login", 6, 600, request.remote_addr)
                return
            g.sid = digest(request.cookies.get(cookie, ""))
            g.account = g.db.execute(
                "SELECT * FROM sessions WHERE id=? AND expires>?",
                (g.sid, int(time.time())),
            ).fetchone()
            if (
                g.account
                and request.method == "POST"
                and not hmac.compare_digest(
                    request.form.get("csrf", "").encode(), g.account["csrf"].encode()
                )
            ):
                raise Problem("forbidden", 403)
            if not g.account:
                if request.method == "POST":
                    raise Problem("forbidden", 403)
                return render_template("login.html", error=None)

    @app.after_request
    def secure(resp):
        resp.headers.update(
            {
                "Cache-Control": "no-store",
                "Referrer-Policy": "same-origin"
                if request.path.startswith("/admin/")
                else "no-referrer",
                "X-Content-Type-Options": "nosniff",
                "X-Frame-Options": "DENY",
                "X-Robots-Tag": "noindex",
                "Content-Security-Policy": "default-src 'none'; style-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",
            }
        )
        if request.path.startswith("/api/"):
            resp.headers.update(
                {
                    "Access-Control-Allow-Origin": public,
                    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
                    "Access-Control-Allow-Headers": "Content-Type",
                    "Vary": "Origin",
                }
            )
        return resp

    @app.teardown_request
    def teardown(_err):
        if "db" in g:
            g.db.close()

    @app.errorhandler(Exception)
    def error(e):
        if isinstance(e, Problem):
            code, status = e.code, e.status
        elif isinstance(e, HTTPException):
            code, status = "invalid", e.code
        elif isinstance(e, sqlite3.IntegrityError):
            code, status = "unavailable", 409
        else:
            app.logger.error("Service error %s", type(e).__name__)
            code, status = "offline", 503
        if request.path.startswith("/admin/"):
            return render_template("login.html", error=code), status
        return jsonify(error=code), status

    @app.get("/api/services")
    def services():
        items = g.db.execute(
            "SELECT id,fr,de,en,duration,price FROM services WHERE enabled=1 ORDER BY id"
        )
        return jsonify(services=[dict(i) for i in items])

    @app.get("/api/slots")
    def openings():
        return jsonify(slots=slots(g.db, service(g.db, request.args.get("service"))))

    def receipt(v):
        return jsonify(
            state=v["state"],
            start=v["starts"],
            title=v["title"],
            calendar=ics(v, cfg["BRAND"]),
            notice="queued",
        )

    @app.post("/api/reservations")
    def book():
        throttle("new", 5, 3600, request.remote_addr)
        return receipt(save(g.db, g.body))

    @app.post("/api/manage")
    def manage():
        token = g.body.get("token")
        if not isinstance(token, str) or len(token) > 512:
            raise Problem("expired", 403)
        v = identify(cfg, g.db, token)
        action = g.body.get("action")
        if action == "view":
            svc = g.db.execute(
                "SELECT * FROM services WHERE id=? AND enabled=1", (v["service"],)
            ).fetchone()
            if svc and (
                svc["price"] != v["price"]
                or svc["duration"] * 60 != v["ends"] - v["starts"]
            ):
                svc = None
            return jsonify(
                title=v["title"],
                start=v["starts"],
                price=v["price"],
                service=v["service"],
                slots=slots(g.db, svc, exclude=v["id"]) if svc else [],
            )
        if action not in ("cancel", "change"):
            raise Problem()
        # Guest can move time or cancel, never change identity, locale, price or service.
        return receipt(
            save(
                g.db,
                {"start": g.body.get("start")},
                key=v["id"],
                version=v["version"],
                cancel=action == "cancel",
            )
        )

    @app.post("/admin/login")
    def login():
        otp = pyotp.TOTP(cfg["ADMIN_TOTP"])
        now = int(time.time())
        code = request.form.get("otp", "")
        password = request.form.get("password", "")
        correct = len(password) <= 256 and check_password_hash(
            cfg["ADMIN_HASH"], password
        )
        if (
            not correct
            or len(code) != 6
            or not code.isascii()
            or not code.isdigit()
            or not otp.verify(code, for_time=now)
        ):
            audit(g.db, "login-refused")
            raise Problem("credentials", 401)
        sid, csrf = secrets.token_urlsafe(32), secrets.token_urlsafe(32)
        with write(g.db):
            used = g.db.execute("SELECT counter FROM otp WHERE id=1").fetchone()
            if used and used[0] >= now // 30:
                raise Problem("credentials", 401)
            g.db.execute("INSERT OR REPLACE INTO otp VALUES(1,?)", (now // 30,))
            g.db.execute(
                "INSERT INTO sessions VALUES(?,?,?)", (digest(sid), csrf, now + 3600)
            )
            audit(g.db, "login")
        resp = make_response(redirect("/admin/", 303))
        resp.set_cookie(
            cookie,
            sid,
            secure=not cfg["LOCAL"],
            httponly=True,
            samesite="Strict",
            max_age=3600,
            path="/",
        )
        return resp

    @app.get("/admin/")
    def agenda():
        return render_template(
            "admin.html", csrf=g.account["csrf"], **overview(g.db, request.args)
        )

    @app.post("/admin/change")
    def edit():
        if request.form.get("op") == "logout":
            g.db.execute("DELETE FROM sessions WHERE id=?", (g.sid,))
            resp = make_response(redirect("/admin/", 303))
            resp.delete_cookie(
                cookie, secure=not cfg["LOCAL"], httponly=True, samesite="Strict"
            )
            return resp
        change(g.db, request.form)
        return redirect("/admin/?saved=1", 303)

    return app
