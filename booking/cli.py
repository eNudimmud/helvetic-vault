"""Invoke with python cli.py from the service directory."""

import getpass
import os
import secrets
import sqlite3
import sys
import time
from pathlib import Path

import pyotp
from engine import connect, init
from notifications import prune, send_one
from settings import config
from werkzeug.security import generate_password_hash


def snapshot(src, dest):
    # Only ever create a new copy. Refuse non-databases and existing destinations.
    src = Path(src).resolve(strict=True)
    dest = Path(dest)
    a = sqlite3.connect(src.as_uri() + "?mode=ro", uri=True)
    try:
        if a.execute("PRAGMA user_version").fetchone()[0] != 1:
            raise ValueError("Unknown schema")
        os.close(os.open(dest, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600))
        b = sqlite3.connect(dest)
        try:
            a.backup(b)
            if b.execute("PRAGMA integrity_check").fetchone()[0] != "ok":
                raise ValueError("Invalid backup")
            b.execute("DELETE FROM sessions")
            b.commit()
        finally:
            b.close()
    finally:
        a.close()


def main(argv):
    os.umask(0o077)
    mode = argv[1]
    if mode == "setup":
        password = getpass.getpass(
            "Mot de passe administrateur (16 caractères minimum) "
        )
        if len(password) < 16 or password != getpass.getpass("Confirmation "):
            raise SystemExit("Mot de passe non confirmé")
        with open(argv[2], "x", encoding="utf8") as f:
            for k, v in dict(
                SIGNING_KEY=secrets.token_urlsafe(48),
                ADMIN_HASH=generate_password_hash(password),
                ADMIN_TOTP=pyotp.random_base32(),
            ).items():
                f.write(k + "=" + v + "\n")
        return
    if mode in ("backup", "restore"):
        snapshot(argv[2], argv[3])
        return
    cfg = config()
    if mode == "serve":
        from app import create_app
        from waitress import serve

        if os.getenv("TRUSTED_PROXY") == "*":
            raise ValueError("A specific proxy address is required")
        serve(
            create_app(cfg),
            host=os.getenv("BIND", "127.0.0.1"),
            port=int(os.getenv("PORT", "8080")),
            **(
                {
                    "trusted_proxy": os.environ["TRUSTED_PROXY"],
                    "trusted_proxy_headers": {"x-forwarded-for", "x-forwarded-proto"},
                }
                if os.getenv("TRUSTED_PROXY")
                else {}
            ),
            max_request_body_size=16384,
            threads=4,
            expose_tracebacks=False,
        )
    elif mode == "worker":
        init(cfg["DB"])
        db = connect(cfg["DB"])
        while True:
            prune(db)
            for _ in range(100):
                if not send_one(db, cfg):
                    break
            time.sleep(15)
    else:
        raise SystemExit("setup | backup | restore | serve | worker")


if __name__ == "__main__":
    main(sys.argv)
