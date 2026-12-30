"""Check rendered DOM and accessibility tree with a local, versioned axe-core script."""

import os
from pathlib import Path
from playwright.sync_api import sync_playwright
from testserver import root

from rendered_audit import violations

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=os.getenv("CHROME"))
    page = b.new_page(reduced_motion="reduce")
    issues = {}
    paths = [
        str(f.parent.relative_to("dist")) + "/"
        for f in Path("dist/fr").rglob("index.html")
        if "diagnostic" not in f.parts
    ]
    paths += ["de/akademie/", "en/academy/", "de/", "en/"]
    for theme, width in [("light", 1280), ("dark", 390)]:
        page.emulate_media(color_scheme=theme)
        page.set_viewport_size(dict(width=width, height=844))
        for path in sorted(paths):
            page.goto(root + path)
            page.evaluate("document.fonts.ready")
            if path == "fr/":
                page.locator("#sales summary").click()
                if width == 390:
                    page.click(".nav-toggle")
            assert "heading" in page.locator("main").aria_snapshot()
            audit = violations(page)
            for key, items in audit:
                for sel, desc in items:
                    if (theme, key, desc) not in issues:
                        print(theme, path, key, sel, desc[:330], flush=True)
                    issues.setdefault((theme, key, desc), []).append((path, sel))
    b.close()
    print(
        2 * len(paths),
        "pages/themes,",
        sum(map(len, issues.values())),
        "affected nodes",
    )
    assert not issues
