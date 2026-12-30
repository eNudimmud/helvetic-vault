"""Process environment only. Nothing in this module is compiled by Astro."""

import os
from urllib.parse import urlsplit

from engine import address


def config():
    c = {
        k: os.environ[k]
        for k in (
            "DB",
            "SITE",
            "ADMIN_ORIGIN",
            "SIGNING_KEY",
            "ADMIN_HASH",
            "ADMIN_TOTP",
            "OWNER",
            "SENDER",
        )
    }
    c.update({k: os.getenv(k, "") for k in ("SMTP_HOST", "SMTP_USER", "SMTP_PASSWORD")})
    c["SMTP_PORT"] = int(os.getenv("SMTP_PORT", "587"))
    c["SITE"] = c["SITE"].rstrip("/")
    c["ADMIN_ORIGIN"] = c["ADMIN_ORIGIN"].rstrip("/")
    c["BRAND"] = os.getenv("BRAND", "Helvetic Vault")
    c["LOCAL"] = os.getenv("LOCAL") == "1"
    if (
        len(c["SIGNING_KEY"]) < 40
        or len(c["ADMIN_TOTP"]) < 32
        or not c["ADMIN_HASH"].startswith("scrypt:")
    ):
        raise ValueError("Configure fresh credentials")
    for url in (c["SITE"], c["ADMIN_ORIGIN"]):
        u = urlsplit(url)
        if (
            not u.hostname
            or u.username
            or u.query
            or u.fragment
            or (c["LOCAL"] and u.hostname not in ("localhost", "127.0.0.1"))
            or (not c["LOCAL"] and u.scheme != "https")
        ):
            raise ValueError("Invalid origin")
    if not c["LOCAL"] and not c["SMTP_HOST"]:
        raise ValueError("Configure SMTP before production")
    if urlsplit(c["ADMIN_ORIGIN"]).path:
        raise ValueError("Expected an origin without a path")
    address(c["OWNER"])
    address(c["SENDER"])
    return c
