"""Run after an Astro build with PUBLIC_BOOKING_API=/api. No external mail."""

import os, sys, tempfile
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright
import pyotp
from rendered_audit import violations

sys.path.insert(0, str(Path("booking").resolve()))
from preview import preview
from engine import connect
from notifications import send_one
from test_booking import configure

shots = Path(os.getenv("CAPTURES", "../"))
with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
    server, cfg = preview(Path(tmp) / "visits.sqlite", "isolated-test-only")
    Thread(target=server.serve_forever, daemon=True).start()
    db = connect(cfg["DB"])
    b = pw.chromium.launch(executable_path=os.getenv("CHROME"))
    p = b.new_page(reduced_motion="reduce", timezone_id="America/Toronto")
    p.set_default_timeout(6000)
    errors = []
    p.on("pageerror", lambda e: errors.append(str(e)))
    root = cfg["SITE"]
    p.goto(root + "/fr/rendez-vous/")
    p.get_by_text("Aucune disponibilité publiée", exact=False).wait_for()
    configure(db)

    def link():
        mails = []
        while send_one(db, cfg, lambda _, msg: mails.append(msg)):
            pass
        items = [m for m in mails if m["To"] == "guest@example.test"]
        assert len(items) == 1
        return next(
            l for l in items[0].get_body().get_content().splitlines() if "#manage=" in l
        )

    def pick(i):
        p.locator("#slots").wait_for()
        p.select_option("[name=day]", index=i)
        p.select_option("[name=time]", index=1)

    def capture(name):
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
        p.screenshot(path=shots / (name + ".png"))
        issues = violations(p)
        assert not issues, (name, issues)

    for lang, slug, width in [
        ("fr", "rendez-vous", 390),
        ("de", "termin", 320),
        ("en", "booking", 1440),
    ]:
        p.set_viewport_size(dict(width=width, height=850))
        url = f"{root}/{lang}/{slug}/"
        p.goto(url)
        pick(3)
        capture("booking-" + lang)
        p.fill("[name=name]", "Guest")
        p.fill("[name=email]", "guest@example.test")
        p.fill("[name=need]", "Example")
        p.check("[name=consent]")
        p.click("#reserve button")
        assert "guest@example.test" in p.inner_text("#review")
        p.click("#back")
        p.click("#reserve button")
        p.click("#confirm")
        p.locator("#calendar").wait_for()
        with p.expect_download() as download:
            p.click("#calendar")
        assert "BEGIN:VEVENT" in download.value.path().read_text()
        first = link()
        assert first.startswith(url)
        p.goto(first)
        pick(4)
        assert "manage=" not in p.url
        p.click("#reserve button")
        p.click("#confirm")
        p.locator("#calendar").wait_for()
        second = link()
        assert first != second
        p.goto(second)
        p.click("#cancel")
        p.click("#confirm")
        p.wait_for_function(
            "()=>document.querySelector('#review').hidden && document.querySelector('#booking-status').textContent.includes('annulé') || /abgesagt|cancelled/.test(document.querySelector('#booking-status').textContent)"
        )
        assert (
            db.execute(
                "SELECT COUNT(*) FROM visits WHERE state='confirmed'"
            ).fetchone()[0]
            == 0
        )
        while send_one(db, cfg, lambda *_: None):
            pass
        print(lang, "create, receipt, ICS, time change and cancellation OK", flush=True)
    p.route("**/api/services", lambda route: route.abort())
    p.goto(root + "/fr/rendez-vous/")
    p.locator("#retry").wait_for()
    p.unroute("**/api/services")
    p.click("#retry")
    p.locator("#slots").wait_for()
    p.goto(cfg["ADMIN_ORIGIN"] + "/admin/")
    p.fill("[name=password]", "isolated-test-only")
    p.fill("[name=otp]", pyotp.TOTP(cfg["ADMIN_TOTP"]).now())
    p.click("button")
    p.locator("#future").wait_for()
    capture("console-desktop")
    p.set_viewport_size(dict(width=360, height=820))
    capture("console-mobile")
    p.get_by_text("Afficher les créneaux").click()
    p.select_option("[name=start]", index=6)
    p.fill("[name=name]", "New guest")
    p.fill("[name=email]", "another@example.test")
    p.get_by_text("Confirmer et notifier").click()
    p.get_by_text("Modifier", exact=True).click()
    p.select_option("[name=start]", index=7)
    p.fill("[name=need]", "Updated")
    p.get_by_text("Confirmer et notifier").click()
    assert (
        db.execute("SELECT need FROM visits WHERE state='confirmed'").fetchone()[0]
        == "Updated"
    )
    p.get_by_label("Je confirme l’annulation").check()
    p.get_by_text("Annuler le rendez-vous").click()
    p.get_by_text("Se déconnecter").click()
    p.locator("[name=password]").wait_for()
    assert not errors, errors
    print("Network recovery, owner login, create, edit, cancellation and logout OK")
    b.close()
    db.close()
    server.shutdown()
    server.server_close()
