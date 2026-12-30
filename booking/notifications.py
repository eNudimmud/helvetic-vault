"""Transactional queue, one process or multiple workers with short leases."""

import smtplib
import ssl
import time
from datetime import UTC, datetime
from email.message import EmailMessage
from email.utils import formatdate

from engine import ZONE, Problem, audit, visit, write
from itsdangerous import BadData, URLSafeTimedSerializer

WORDS = {
    "fr": (
        "Rendez-vous confirmé",
        "Rendez-vous modifié",
        "Rendez-vous annulé",
        "Rappel de votre rendez-vous",
        "Modifier ou annuler avec le lien personnel ci-dessous. Il expire au plus tard dans 30 jours ou au début du rendez-vous.",
        "En cas de difficulté, répondez à ce message.",
    ),
    "de": (
        "Termin bestätigt",
        "Termin geändert",
        "Termin abgesagt",
        "Terminerinnerung",
        "Über diesen persönlichen Link können Sie umbuchen oder absagen. Er gilt höchstens 30 Tage und nur bis zum Terminbeginn.",
        "Bei Fragen antworten Sie bitte auf diese Nachricht.",
    ),
    "en": (
        "Meeting confirmed",
        "Meeting updated",
        "Meeting cancelled",
        "Meeting reminder",
        "Reschedule or cancel with this private link. It expires after 30 days or at the start of the meeting, whichever comes first.",
        "Reply to this message if you need help.",
    ),
}
EVENTS = ("confirmed", "changed", "cancelled", "reminder")


def signer(cfg):
    return URLSafeTimedSerializer(cfg["SIGNING_KEY"], salt="booking-link-v1")


def identify(cfg, db, token):
    try:
        key, version = signer(cfg).loads(token, max_age=30 * 86400)
    except (BadData, TypeError, ValueError):
        raise Problem("expired", 403)
    v = visit(db, key)
    if (
        v["version"] != version
        or v["state"] != "confirmed"
        or v["starts"] <= time.time()
    ):
        raise Problem("expired", 403)
    return v


def ics(v, brand="Helvetic Vault"):
    brand = "".join(c for c in brand if c.isalnum() or c in " .-*")[:30]

    def fmt(t):
        return datetime.fromtimestamp(t, UTC).strftime("%Y%m%dT%H%M%SZ")

    status = "CANCELLED" if v["state"] == "cancelled" else "CONFIRMED"
    lines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//" + brand + "//Booking//EN",
        "BEGIN:VEVENT",
        "UID:" + v["id"] + "@booking",
        "SEQUENCE:" + str(v["version"]),
        "DTSTAMP:" + fmt(v["updated"]),
        "DTSTART:" + fmt(v["starts"]),
        "DTEND:" + fmt(v["ends"]),
        "STATUS:" + status,
        "SUMMARY:" + brand,
        "END:VEVENT",
        "END:VCALENDAR",
        "",
    ]
    return "\r\n".join(lines)


def message(cfg, v, job):
    owner = job["audience"] == "owner"
    lang = "fr" if owner else v["lang"]
    words = WORDS[lang]
    subject = words[EVENTS.index(job["event"])]
    day = datetime.fromtimestamp(v["starts"], ZONE).strftime("%d.%m.%Y %H:%M")
    text = [
        subject,
        v["title"],
        day + " · Europe/Zurich · " + str((v["ends"] - v["starts"]) // 60) + " min",
        v["price"],
    ]
    if owner:
        text.append(cfg["ADMIN_ORIGIN"] + "/admin/")
    else:
        if v["state"] == "confirmed" and v["starts"] > time.time():
            token = signer(cfg).dumps([v["id"], v["version"]])
            slug = {"fr": "rendez-vous", "de": "termin", "en": "booking"}[lang]
            text.extend([words[4], f"{cfg['SITE']}/{lang}/{slug}/#manage={token}"])
        text.append(words[5])
    msg = EmailMessage()
    msg["From"] = cfg["SENDER"]
    msg["Reply-To"] = cfg["OWNER"]
    msg["To"] = cfg["OWNER"] if owner else v["email"]
    msg["Date"] = formatdate(localtime=False)
    msg["Subject"] = cfg["BRAND"] + " · " + subject
    msg["Message-ID"] = (
        f"<{v['id']}.{v['version']}.{job['event']}.{job['audience']}@{cfg['SENDER'].split('@')[-1]}>"
    )
    msg.set_content("\n\n".join(filter(None, text)))
    msg.add_attachment(
        ics(v, cfg["BRAND"]).encode(),
        maintype="text",
        subtype="calendar",
        filename="meeting.ics",
    )
    return msg


def deliver(cfg, msg):
    if not cfg.get("SMTP_HOST"):
        raise RuntimeError("SMTP offline")
    with smtplib.SMTP(
        cfg["SMTP_HOST"], int(cfg.get("SMTP_PORT", 587)), timeout=15
    ) as smtp:
        smtp.starttls(context=ssl.create_default_context())
        if cfg.get("SMTP_USER"):
            smtp.login(cfg["SMTP_USER"], cfg["SMTP_PASSWORD"])
        if smtp.send_message(msg):
            raise RuntimeError("SMTP rejected")


def send_one(db, cfg, send=deliver):
    now = int(time.time())
    with write(db):
        job = db.execute(
            """SELECT * FROM outbox WHERE status IN ('waiting','sending') AND due<=?
                        ORDER BY due,id LIMIT 1""",
            (now,),
        ).fetchone()
        if not job:
            return False
        v = visit(db, job["visit"])
        if v["version"] != job["version"] or (
            job["event"] == "reminder" and v["starts"] <= now
        ):
            db.execute("UPDATE outbox SET status='obsolete' WHERE id=?", (job["id"],))
            return True
        db.execute(
            "UPDATE outbox SET status='sending',due=?,attempts=attempts+1 WHERE id=?",
            (now + 300, job["id"]),
        )
    try:
        send(cfg, message(cfg, v, job))
        status = "sent"
    except Exception:
        status = "failed" if job["attempts"] >= 4 else "waiting"
    with write(db):
        db.execute(
            "UPDATE outbox SET status=?,due=? WHERE id=? AND attempts=?",
            (status, now + 60 * 2 ** job["attempts"], job["id"], job["attempts"] + 1),
        )
        audit(db, "mail-" + status, job["id"])
    return True


def prune(db):
    with write(db):
        now = int(time.time())
        db.execute("DELETE FROM visits WHERE ends<?", (now - 365 * 86400,))
        db.execute("DELETE FROM audit WHERE at<?", (now - 90 * 86400,))
        db.execute("DELETE FROM sessions WHERE expires<=?", (now,))
        db.execute("DELETE FROM limits WHERE expires<=?", (now,))
