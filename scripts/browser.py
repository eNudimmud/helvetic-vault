"""Run against a static build mounted at URL. Requires Python Playwright + Chromium."""

import os
from pathlib import Path
from playwright.sync_api import sync_playwright
import xml.etree.ElementTree as ET
from testserver import root, images

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROME"))
    page = browser.new_page(locale="de-CH", reduced_motion="reduce")
    page.set_default_timeout(6000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(root)
    page.wait_for_url(root + "fr/")
    for w in (320, 360, 390, 420, 768, 1040, 1280, 1440):
        page.set_viewport_size(dict(width=w, height=844))
        for u in (
            "en/services/operations/",
            "de/leistungen/betrieb/",
            "fr/accompagnements/operations/",
        ):
            if u.startswith("en"):
                page.goto(root + u)
            else:
                page.locator('header .langs a[lang^="' + u[:2] + '"]').click()
            page.wait_for_url(root + u)
            assert page.locator("header .langs a:visible").count() == 3, w
            assert page.locator("header").evaluate("(h)=>h.scrollWidth<=innerWidth"), w
        if w == 360:
            page.locator(".nav-toggle").press("Enter")
            page.keyboard.press("Escape")
            assert page.locator(".nav-toggle:focus").count() == 1
    page.goto(root + "en/contact/?area=planning#formulaire")
    page.locator("header .langs a[lang^=fr]").click()
    page.wait_for_url(root + "fr/contact/?area=planning#formulaire")
    for lang, contact in [("fr", "contact"), ("en", "contact"), ("de", "kontakt")]:
        page.goto(root + lang + "/diagnostic/")
        page.wait_for_url(root + lang + "/" + contact + "/#questionnaire")
        page.goto(root + lang + "/")
        page.locator("#planning summary").click()
        label = page.locator("#planning summary strong").inner_text()
        page.locator("#planning .discuss a").first.click()
        page.wait_for_url(root + lang + "/" + contact + "/?area=planning#formulaire")
        form = page.locator("[data-contact-form]")
        note = form.locator("[name=message]")
        assert label in note.input_value()
        for _ in range(5):
            page.locator("[data-q-body] input").first.check()
            page.click("[data-q-next]")
        page.locator("[data-q-body] textarea").first.fill("Test <local>")
        page.click("[data-q-next]")
        page.click('[data-q-body] a[href="#formulaire"]')
        assert "Test <local>" in note.input_value()
        assert form.locator("[name=pathway]").input_value()
        form.locator("[data-submit]").click()
        assert form.locator("[aria-invalid=true]").count() == 3
        assert form.locator("[name=name]:focus").count()
        form.locator("[name=name]").fill("Test")
        form.locator("[name=email]").fill("local@example.test")
        form.locator("[name=consent]").check()
        # Only the static mail draft, on the loopback test server.
        if root.startswith("http://127.0.0.1:"):
            assert not page.evaluate(
                "JSON.parse(document.getElementById('qualifier-data').textContent).endpoint"
            )
            form.locator("[data-submit]").click()
            form.locator("[data-status][data-tone=draft]").wait_for()
    urls = [
        i.findtext("{*}loc").split("/helvetic-vault/")[-1]
        for i in ET.parse("dist/sitemap.xml").findall("{*}url")
    ]
    overflow = []
    for path in urls:
        assert page.goto(root + path).ok and page.reload().ok, path
        assert page.locator("html").get_attribute("lang").startswith(path[:2])
        for w in (320, 390, 1440):
            page.set_viewport_size(dict(width=w, height=844))
            page.evaluate("document.fonts.ready")
            if page.evaluate("document.documentElement.scrollWidth>innerWidth+1"):
                overflow.append((path, w))
            if (
                path in ["fr/", "de/", "fr/contact/", "fr/academie/", "fr/rendez-vous/"]
                and w != 320
            ):
                page.screenshot(
                    path=images / (path.replace("/", "-") + str(w) + ".png")
                )
    print(
        len(urls),
        "direct loads and reloads, 8 widths, translated paths, contact, keyboard OK",
    )
    print("overflow", overflow, "errors", errors)
    assert not errors and not overflow
    browser.close()
