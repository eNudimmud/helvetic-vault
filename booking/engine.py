"""Single owner, single local SQLite volume. Dates are Zurich wall dates, instants are Unix seconds."""

import re
import secrets
import sqlite3
import time
from contextlib import contextmanager
from datetime import datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

ZONE = ZoneInfo("Europe/Zurich")
LANGS = ("fr", "de", "en")


class Problem(Exception):
    def __init__(self, code="invalid", status=400):
        self.code, self.status = code, status


def connect(path):
    db = sqlite3.connect(path, timeout=10, isolation_level=None)
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA foreign_keys=ON")
    db.execute("PRAGMA synchronous=FULL")
    return db


def init(path):
    db = connect(path)
    try:
        if db.execute("PRAGMA user_version").fetchone()[0] > 1:
            raise RuntimeError("Newer schema")
        db.executescript(Path(__file__).with_name("schema.sql").read_text())
    finally:
        db.close()


@contextmanager
def write(db):
    # Lock before reading availability. No external I/O while holding the lock.
    db.execute("BEGIN IMMEDIATE")
    try:
        yield
        db.commit()
    except BaseException:
        db.rollback()
        raise


def number(v, low=0, high=10**10):
    if not re.fullmatch("[0-9]{1,11}", str(v)) or not low <= int(v) <= high:
        raise Problem()
    return int(v)


def clean(v, size, required=True):
    if (
        not isinstance(v, str)
        or len(v) > size
        or (required and not v.strip())
        or any(ord(c) < 32 and c != "\n" for c in v)
    ):
        raise Problem()
    return v.strip()


def address(s):
    s = clean(s, 254).lower()
    if not re.fullmatch(r"[a-z0-9_+.'%-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+", s) or ".." in s:
        raise Problem()
    return s


def audit(db, action, key=""):
    db.execute("INSERT INTO audit VALUES(?,?,?)", (int(time.time()), action, str(key)))


def policy(db):
    return db.execute("SELECT * FROM policy").fetchone()


def service(db, key):
    row = db.execute(
        "SELECT * FROM services WHERE id=? AND enabled=1", (number(key, 1),)
    ).fetchone()
    if not row:
        raise Problem("unavailable", 409)
    return row


def visit(db, key):
    row = db.execute("SELECT * FROM visits WHERE id=?", (key,)).fetchone()
    if not row:
        raise Problem("expired", 403)
    return row


def local_stamp(day, minutes):
    # No invented wall times. Omit both ambiguous and nonexistent boundaries.
    wall = datetime.combine(day, datetime.min.time()) + timedelta(minutes=minutes)
    a, b = (wall.replace(tzinfo=ZONE, fold=f) for f in (0, 1))
    if a.utcoffset() != b.utcoffset():
        return None
    return int(a.timestamp())


def span(day, begin, end):
    a, b = local_stamp(day, begin), local_stamp(day, end)
    if a is None or b is None or b - a != (end - begin) * 60:
        return None
    return a, b


def slots(db, svc, *, now=None, exclude=""):
    now = int(time.time()) if now is None else now
    cfg = policy(db)
    today = datetime.fromtimestamp(now, ZONE).date()
    rules = db.execute("SELECT * FROM windows").fetchall()
    taken = db.execute(
        "SELECT starts,busy_until FROM visits WHERE state='confirmed' AND busy_until>? AND id<>?",
        (now, exclude),
    ).fetchall()
    duration = svc["duration"] + svc["gap"]
    available = set()
    for offset in range(cfg["horizon"]):
        day = today + timedelta(days=offset)
        key = day.isoformat()
        special = [
            r for r in rules if r["kind"] != "weekly" and r["first"] <= key <= r["last"]
        ]
        openings = [r for r in special if r["kind"] == "extra"] or [
            r for r in rules if r["kind"] == "weekly" and r["weekday"] == day.weekday()
        ]
        closed = [r for r in special if r["kind"] == "closed"]
        for rule in openings:
            for minute in range(rule["begins"], rule["ends"] - duration + 1, duration):
                if any(
                    r["begins"] < minute + duration and minute < r["ends"]
                    for r in closed
                ):
                    continue
                interval = span(day, minute, minute + duration)
                if not interval:
                    continue
                start, end = interval
                if start <= now + cfg["lead_hours"] * 3600:
                    continue
                if not any(a < end and start < b for a, b in taken):
                    available.add(start)
    return sorted(available)


def queue(db, v, event, now):
    cfg = policy(db)
    db.execute(
        "UPDATE outbox SET status='obsolete' WHERE visit=? AND status IN ('waiting','failed')",
        (v["id"],),
    )

    def add(audience, kind, due):
        db.execute(
            "INSERT INTO outbox(visit,version,event,audience,due) VALUES(?,?,?,?,?)",
            (v["id"], v["version"], kind, audience, due),
        )

    add("guest", event, now)
    if cfg["owner_notify"]:
        add("owner", event, now)
    due = v["starts"] - cfg["remind_hours"] * 3600
    if event != "cancelled" and cfg["remind_hours"] and due > now:
        add("guest", "reminder", due)
    audit(db, event, v["id"])


def save(db, data, *, key=None, version=None, cancel=False, owner=False):
    with write(db):
        now = int(time.time())
        old = visit(db, key) if key else None
        if old and (
            old["state"] != "confirmed"
            or old["version"] != version
            or old["starts"] <= now
        ):
            raise Problem("expired", 403)
        if cancel and old:
            db.execute(
                "UPDATE visits SET state='cancelled',version=version+1,updated=? WHERE id=?",
                (now, key),
            )
            new = visit(db, key)
            queue(db, new, "cancelled", now)
            return new
        if (
            not owner
            and not old
            and (data.get("consent") is not True or data.get("website"))
        ):
            raise Problem()
        if not old or owner:
            lang = data.get("lang")
            if lang not in LANGS:
                raise Problem()
            name = clean(data.get("name"), 90)
            email = address(data.get("email"))
            if "\n" in name:
                raise Problem()
            service_id = number(data.get("service"), 1)
        else:
            lang, name, email, service_id = (
                old[k] for k in ("lang", "name", "email", "service")
            )
        need = clean(data.get("need", old["need"] if old else ""), 600, False)
        start = number(data.get("start"), 1)
        if not old:
            req = clean(data.get("requestId"), 64)
            if not re.fullmatch(r"[a-zA-Z0-9-]{24,64}", req):
                raise Problem()
            prior = db.execute(
                "SELECT * FROM visits WHERE request_id=?", (req,)
            ).fetchone()
            if prior:
                if prior["state"] == "confirmed" and tuple(
                    prior[k]
                    for k in ("service", "starts", "name", "email", "lang", "need")
                ) == (service_id, start, name, email, lang, need):
                    return prior
                raise Problem("unavailable", 409)
        svc = service(db, service_id)
        if not owner:
            # A service can be changed by the owner while a guest is reviewing the booking.
            duration = (
                (old["ends"] - old["starts"]) // 60 if old else data.get("duration")
            )
            price = old["price"] if old else data.get("price")
            title = old["title"] if old else data.get("title")
            if (duration, price, title) != (svc["duration"], svc["price"], svc[lang]):
                raise Problem("unavailable", 409)
        if start not in slots(db, svc, now=now, exclude=key or ""):
            raise Problem("unavailable", 409)
        end = start + svc["duration"] * 60
        values = (
            service_id,
            start,
            end,
            end + svc["gap"] * 60,
            lang,
            name,
            email,
            need,
            svc[lang],
            svc["price"],
        )
        if old:
            db.execute(
                """UPDATE visits SET service=?,starts=?,ends=?,busy_until=?,lang=?,name=?,email=?,need=?,title=?,price=?,
                          version=version+1,updated=? WHERE id=?""",
                (*values, now, key),
            )
        else:
            key = secrets.token_hex(16)
            db.execute(
                "INSERT INTO visits VALUES(?,?,?,?,?,?,?,?,?,?,?,?,1,'confirmed',?,?)",
                (key, req, *values, now, now),
            )
        new = visit(db, key)
        queue(db, new, "changed" if old else "confirmed", now)
        return new
