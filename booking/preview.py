"""Temporary loopback-only rehearsal. No network email or published calendar."""

import os
import secrets
import tempfile
from pathlib import Path
from threading import Thread
from wsgiref.simple_server import WSGIRequestHandler, make_server

import pyotp
from app import create_app
from engine import connect
from notifications import send_one
from werkzeug.security import generate_password_hash
from werkzeug.utils import send_from_directory


class Quiet(WSGIRequestHandler):
    def log_message(self, *args):
        pass


def preview(path, password, port=0):
    dist = Path(__file__).resolve().parents[1] / "dist"
    if 'data-url="/api"' not in (dist / "fr/rendez-vous/index.html").read_text():
        raise RuntimeError(
            "Build Astro with BASE_PATH=/helvetic-vault PUBLIC_BOOKING_API=/api"
        )
    server = make_server("127.0.0.1", port, None, handler_class=Quiet)
    origin = f"http://127.0.0.1:{server.server_port}"
    cfg = dict(
        DB=str(path),
        SITE=origin + "/helvetic-vault",
        ADMIN_ORIGIN=origin,
        LOCAL=True,
        BRAND="Helvetic Vault",
        OWNER="owner@example.test",
        SENDER="booking@example.test",
        SIGNING_KEY=secrets.token_urlsafe(48),
        ADMIN_HASH=generate_password_hash(password),
        ADMIN_TOTP=pyotp.random_base32(),
    )
    app = create_app(cfg)

    def router(environ, start_response):
        url = environ["PATH_INFO"]
        if url.startswith("/helvetic-vault/"):
            filename = url[len("/helvetic-vault/") :]
            if filename.endswith("/"):
                filename += "index.html"
            return send_from_directory(dist, filename, environ)(environ, start_response)
        return app(environ, start_response)

    server.set_app(router)
    return server, cfg


if __name__ == "__main__":
    os.umask(0o077)
    with tempfile.TemporaryDirectory() as folder:
        password = secrets.token_urlsafe(24)
        server, cfg = preview(Path(folder) / "agenda.sqlite", password, 8080)
        db = connect(cfg["DB"])
        Thread(target=server.serve_forever, daemon=True).start()
        print("Essai local éphémère. Utiliser des données fictives uniquement.")
        print(cfg["SITE"] + "/fr/rendez-vous/", cfg["ADMIN_ORIGIN"] + "/admin/")
        print("Mot de passe temporaire", password)

        def capture(_, msg):
            print(msg["Subject"], msg.get_body().get_content())

        try:
            while True:
                print("Code actuel", pyotp.TOTP(cfg["ADMIN_TOTP"]).now())
                input(
                    "Entrée pour lire les notifications locales et actualiser le code. Ctrl+C pour quitter. "
                )
                while send_one(db, cfg, capture):
                    pass
        finally:
            server.shutdown()
            server.server_close()
            db.close()
