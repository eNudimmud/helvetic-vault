import secrets
import tempfile
import time
import unittest
from concurrent.futures import ThreadPoolExecutor
from datetime import date, datetime
from threading import Barrier
from unittest.mock import patch

import pyotp
from app import create_app
from cli import snapshot
from console import change
from engine import ZONE, connect, local_stamp, save, service, slots, span, visit
from notifications import identify, message, prune, send_one, signer
from werkzeug.security import generate_password_hash


def configuration(path):
    return dict(
        DB=path,
        LOCAL=False,
        SITE="https://public.example.test/site",
        ADMIN_ORIGIN="https://admin.example.test",
        BRAND="Test",
        OWNER="owner@example.test",
        SENDER="booking@example.test",
        SIGNING_KEY=secrets.token_urlsafe(48),
        ADMIN_HASH=generate_password_hash("test-only"),
        ADMIN_TOTP=pyotp.random_base32(),
    )


def configure(db):
    change(
        db,
        dict(
            op="service",
            fr="Entretien",
            de="Gespräch",
            en="Meeting",
            duration=45,
            gap=15,
            enabled=True,
        ),
    )
    change(db, dict(op="policy", lead=1, horizon=15, remind=2, owner="on"))
    for weekday in range(7):
        change(
            db,
            dict(
                op="window",
                kind="weekly",
                weekday=weekday,
                begins="09:00",
                ends="13:00",
            ),
        )


class TestBooking(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.cfg = configuration(self.temp.name + "/data.sqlite")
        self.app = create_app(self.cfg)
        self.c = self.app.test_client()
        self.db = connect(self.cfg["DB"])
        self.assertEqual(self.c.get("/api/services").json, {"services": []})
        configure(self.db)
        self.times = self.c.get("/api/slots?service=1").json["slots"]
        self.data = dict(
            service=1,
            title="Entretien",
            price="",
            duration=45,
            name="Guest",
            email="visitor@example.test",
            lang="fr",
            need="Private",
            start=self.times[6],
            consent=True,
            requestId=secrets.token_hex(16),
        )
        self.origin = {"Origin": "https://public.example.test"}
        self.admin = {"Origin": self.cfg["ADMIN_ORIGIN"]}

    def tearDown(self):
        self.db.close()
        self.temp.cleanup()

    def test_parallel(self):
        barrier = Barrier(8)

        def go(i):
            c = self.app.test_client()
            barrier.wait()
            return c.post(
                "/api/reservations",
                json=dict(self.data, requestId=secrets.token_hex(16)),
                headers=self.origin,
                environ_overrides={"REMOTE_ADDR": f"192.0.2.{i}"},
            ).status_code

        with ThreadPoolExecutor(8) as workers:
            self.assertEqual(sorted(workers.map(go, range(8))), [200] + [409] * 7)
        self.assertEqual(
            self.db.execute("SELECT count(*) FROM visits").fetchone()[0], 1
        )
        self.assertEqual(
            self.db.execute("SELECT count(*) FROM outbox").fetchone()[0], 3
        )

    def test_idempotent_private(self):
        for _ in range(2):
            r = self.c.post("/api/reservations", json=self.data, headers=self.origin)
            self.assertEqual(r.status_code, 200)
            self.assertIn("DTSTART:", r.json["calendar"])
            self.assertNotIn("visitor", r.text)
        self.assertEqual(
            self.db.execute("SELECT count(*) FROM visits").fetchone()[0], 1
        )
        r = self.c.get("/api/slots?service=1")
        self.assertNotIn(self.data["start"], r.json["slots"])
        self.assertEqual(set(r.json), {"slots"})
        self.assertNotIn("Private", r.text)
        self.assertEqual(self.c.get("/admin/").text.count("visitor"), 0)

    def test_move_cancel_expiry_isolation(self):
        v = save(self.db, self.data)
        token = signer(self.cfg).dumps([v["id"], v["version"]])

        def send(action, key):
            return self.c.post(
                "/api/manage",
                headers=self.origin,
                json=dict(
                    action=action,
                    token=key,
                    start=self.times[7],
                    email="x@example.test",
                ),
            )

        self.assertEqual(send("view", token + "bad").status_code, 403)
        with patch("time.time", return_value=time.time() - 32 * 86400):
            expired = signer(self.cfg).dumps([v["id"], 1])
        self.assertEqual(send("change", expired).status_code, 403)
        self.assertEqual(send("view", token).json["start"], self.times[6])
        self.assertEqual(send("change", token).json["start"], self.times[7])
        self.assertEqual(visit(self.db, v["id"])["email"], self.data["email"])
        self.assertEqual(send("cancel", token).status_code, 403)
        other = create_app(
            configuration(self.temp.name + "/second.sqlite")
        ).test_client()
        new = signer(self.cfg).dumps([v["id"], 2])
        self.assertEqual(
            other.post(
                "/api/manage", headers=self.origin, json=dict(action="view", token=new)
            ).status_code,
            403,
        )
        self.assertEqual(send("cancel", new).json["state"], "cancelled")
        self.assertEqual(send("cancel", new).status_code, 403)
        self.assertIn(self.times[7], slots(self.db, service(self.db, 1)))
        self.assertEqual(
            self.db.execute(
                "SELECT count(*) FROM outbox WHERE status='waiting'"
            ).fetchone()[0],
            2,
        )

    def test_price_or_duration_change_requires_review(self):
        for delta in (dict(price="CHF 20"), dict(duration=60), dict(title="Other")):
            response = self.c.post(
                "/api/reservations", json={**self.data, **delta}, headers=self.origin
            )
            self.assertEqual(response.status_code, 409)
        self.assertEqual(
            self.db.execute("SELECT count(*) FROM visits").fetchone()[0], 0
        )

    def test_rules_dst(self):
        for day in (date(2027, 3, 28), date(2027, 10, 31)):
            self.assertIsNone(local_stamp(day, 150))
            self.assertIsNone(span(day, 60, 240))
            self.assertIsNotNone(span(day, 420, 480))
        self.assertEqual(
            local_stamp(date(2027, 3, 28), 420) - local_stamp(date(2027, 3, 27), 420),
            23 * 3600,
        )
        self.assertEqual(
            local_stamp(date(2027, 10, 31), 420) - local_stamp(date(2027, 10, 30), 420),
            25 * 3600,
        )
        day = datetime.fromtimestamp(self.times[6], ZONE).date()
        change(
            self.db,
            dict(
                op="window", kind="extra", first=str(day), begins="14:00", ends="16:00"
            ),
        )
        times = slots(self.db, service(self.db, 1))
        self.assertNotIn(self.times[6], times)
        self.assertIn(local_stamp(day, 840), times)
        change(
            self.db,
            dict(
                op="window", kind="closed", first=str(day), begins="14:50", ends="15:30"
            ),
        )
        self.assertNotIn(local_stamp(day, 840), slots(self.db, service(self.db, 1)))
        change(
            self.db,
            dict(
                op="window",
                kind="closed",
                first=str(day),
                last=str(day),
                begins="00:00",
                ends="24:00",
            ),
        )
        self.assertFalse(
            any(
                datetime.fromtimestamp(s, ZONE).date() == day
                for s in slots(self.db, service(self.db, 1))
            )
        )

    def test_validation_and_abuse(self):
        for params in [
            dict(start=1),
            dict(name=""),
            dict(email="bad"),
            dict(consent=False),
            dict(website="spam"),
            dict(lang="it"),
        ]:
            r = self.c.post(
                "/api/reservations", json={**self.data, **params}, headers=self.origin
            )
            self.assertIn(r.status_code, (400, 409, 429))
        self.assertEqual(r.status_code, 429)
        self.assertEqual(
            self.c.post(
                "/api/reservations", json=self.data, headers=self.admin
            ).status_code,
            403,
        )
        self.assertEqual(
            self.db.execute("SELECT count(*) FROM visits").fetchone()[0], 0
        )

    def test_auth(self):
        self.assertEqual(
            self.c.post("/admin/change", headers=self.admin).status_code, 403
        )
        creds = dict(password="test-only", otp=pyotp.TOTP(self.cfg["ADMIN_TOTP"]).now())
        self.assertEqual(
            self.c.post(
                "/admin/login", data={"password": "bad"}, headers=self.admin
            ).status_code,
            401,
        )
        login = self.c.post("/admin/login", data=creds, headers=self.admin)
        self.assertEqual(login.status_code, 303)
        for flag in ["Secure", "HttpOnly", "SameSite=Strict"]:
            self.assertIn(flag, login.headers["Set-Cookie"])
        self.assertEqual(
            self.c.post("/admin/login", data=creds, headers=self.admin).status_code, 401
        )
        self.assertIn("Prestations", self.c.get("/admin/").text)
        self.assertEqual(
            self.c.post(
                "/admin/change", data=dict(op="logout"), headers=self.admin
            ).status_code,
            403,
        )
        csrf = self.db.execute("SELECT csrf FROM sessions").fetchone()[0]
        self.assertEqual(
            self.c.post(
                "/admin/change", data=dict(op="logout", csrf=csrf), headers=self.origin
            ).status_code,
            403,
        )
        self.assertEqual(
            self.c.post(
                "/admin/change", data=dict(op="logout", csrf=csrf), headers=self.admin
            ).status_code,
            303,
        )
        self.assertNotIn("Prestations", self.c.get("/admin/").text)

    def test_mail(self):
        v = save(self.db, self.data)

        def fail(*_):
            raise OSError()

        sent = []

        def capture(cfg, msg):
            sent.append(msg)

        self.assertTrue(send_one(self.db, self.cfg, fail))
        self.assertEqual(visit(self.db, v["id"])["state"], "confirmed")
        send_one(self.db, self.cfg, capture)
        self.assertEqual(sent[0]["To"], self.cfg["OWNER"])
        self.assertNotIn("#manage=", sent[0].get_body().get_content())
        for _ in range(4):
            self.db.execute("UPDATE outbox SET due=0 WHERE id=1")
            send_one(self.db, self.cfg, fail)
        self.assertEqual(
            self.db.execute("SELECT status FROM outbox WHERE id=1").fetchone()[0],
            "failed",
        )
        change(self.db, dict(op="retry", id=1))
        send_one(self.db, self.cfg, capture)
        token = sent[-1].get_body().get_content().split("#manage=")[1].split()[0]
        self.assertEqual(identify(self.cfg, self.db, token)["id"], v["id"])
        self.assertTrue(list(sent[-1].iter_attachments()))
        self.assertFalse(send_one(self.db, self.cfg, capture))
        self.db.execute("UPDATE outbox SET due=0 WHERE event='reminder'")
        self.assertTrue(send_one(self.db, self.cfg, capture))
        for lang, title in [("de", "Termin"), ("fr", "Rendez-vous"), ("en", "Meeting")]:
            msg = message(
                self.cfg,
                dict(dict(v), lang=lang),
                dict(event="changed", audience="guest"),
            )
            self.assertIn(title, msg["Subject"])
            self.assertNotIn("Private", msg.get_body().get_content())

    def test_backup_and_pruning(self):
        save(self.db, self.data)
        dest = self.temp.name + "/backup"
        snapshot(self.cfg["DB"], dest)
        with self.assertRaises(FileExistsError):
            snapshot(self.cfg["DB"], dest)
        snapshot(dest, dest + "2")
        restored = connect(dest + "2")
        self.assertEqual(
            restored.execute("SELECT count(*) FROM visits").fetchone()[0], 1
        )
        with patch("time.time", return_value=time.time() + 390 * 86400):
            prune(restored)
        self.assertEqual(
            restored.execute("SELECT count(*) FROM visits").fetchone()[0], 0
        )
        self.assertEqual(
            restored.execute("SELECT count(*) FROM outbox").fetchone()[0], 0
        )
        restored.close()
