"""Verify the real SMTP transport against an ephemeral local TLS listener only."""

import asyncio
import os
import secrets
import ssl
import subprocess
import sys
from email import policy
from email.parser import BytesParser
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch

from aiosmtpd.smtp import SMTP

sys.path.insert(0, str(Path("booking").resolve()))
from engine import connect, init, save, service, slots, visit
from notifications import send_one
from test_booking import configure, configuration


class Inbox:
    def __init__(self):
        self.mail = []
        self.reject = True

    async def handle_DATA(self, server, session, envelope):
        assert session.ssl
        if self.reject:
            self.reject = False
            return "451 Temporary error"
        self.mail.append(
            BytesParser(policy=policy.default).parsebytes(envelope.content)
        )
        return "250 Accepted"


def exchange(folder, port, inbox):
    cfg = configuration(str(folder / "temporary.sqlite"))
    cfg.update(SMTP_HOST="127.0.0.1", SMTP_PORT=port)
    init(cfg["DB"])
    db = connect(cfg["DB"])
    try:
        configure(db)
        v = save(
            db,
            dict(
                service=1,
                title="Gespräch",
                duration=45,
                price="",
                lang="de",
                name="Test",
                email="guest@example.test",
                need="Private",
                start=slots(db, service(db, 1))[6],
                consent=True,
                requestId=secrets.token_hex(16),
            ),
        )
        assert send_one(db, cfg)
        assert not inbox.mail and not inbox.reject
        assert visit(db, v["id"])["state"] == "confirmed"
        assert db.execute("SELECT status, attempts FROM outbox WHERE id=1").fetchone()[
            :
        ] == ("waiting", 1)
        assert send_one(db, cfg)
        db.execute("UPDATE outbox SET due=0 WHERE id=1")
        assert send_one(db, cfg)
        owner, guest = inbox.mail
        assert (
            owner["To"] == cfg["OWNER"]
            and "#manage=" not in owner.get_body().get_content()
        )
        assert (
            guest["To"] == "guest@example.test"
            and "Termin bestätigt" in guest["Subject"]
        )
        body = guest.get_body().get_content()
        assert "/de/termin/#manage=" in body and "Private" not in body
        assert b"BEGIN:VCALENDAR" in next(guest.iter_attachments()).get_payload(
            decode=True
        )
        assert db.execute("SELECT status,attempts FROM outbox WHERE id=1").fetchone()[
            :
        ] == ("sent", 2)
    finally:
        db.close()


async def run(folder):
    cert, key = folder / "cert.pem", folder / "key.pem"
    subprocess.run(
        [
            "openssl",
            "req",
            "-x509",
            "-newkey",
            "rsa:2048",
            "-nodes",
            "-days",
            "1",
            "-subj",
            "/CN=localhost",
            "-addext",
            "subjectAltName=IP:127.0.0.1",
            "-keyout",
            str(key),
            "-out",
            str(cert),
        ],
        check=True,
        stderr=subprocess.PIPE,
    )
    ctx = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
    ctx.load_cert_chain(cert, key)
    inbox = Inbox()
    server = await asyncio.get_running_loop().create_server(
        lambda: SMTP(inbox, tls_context=ctx, require_starttls=True), "127.0.0.1", 0
    )
    async with server:
        with patch.dict(os.environ, SSL_CERT_FILE=str(cert)):
            await asyncio.to_thread(
                exchange, folder, server.sockets[0].getsockname()[1], inbox
            )
    print("Loopback STARTTLS, SMTP 451, retry, two recipients, private link and ICS OK")


if __name__ == "__main__":
    with TemporaryDirectory() as temp:
        asyncio.run(run(Path(temp)))
