"""Browser tests. Set HERMES_SOURCE to a trusted checkout with Hermes dependencies to parse outputs."""

import argparse, os, sys, shlex, json
from pathlib import Path
from testserver import root, images
from playwright.sync_api import sync_playwright

hermes = os.getenv("HERMES_SOURCE")
if hermes:
    sys.path.insert(0, str(Path(hermes).resolve()))
    from hermes_cli.subcommands.cron import build_cron_parser
    from agent.skill_utils import parse_frontmatter

    parser = argparse.ArgumentParser()
    build_cron_parser(parser.add_subparsers(), cmd_cron=lambda: None)


def check(body, kind, i):
    if i == 1:
        assert len(json.loads(body)) in (10, 12)
    if kind == "skill" and i == 2:
        assert body.startswith("---") and "plan-action" in body
        if hermes:
            meta, content = parse_frontmatter(body)
            assert (
                meta["name"] == "plan-action"
                and meta["description"]
                and "Zoé" in content
            )
    if kind == "routine" and i == 2:
        args = shlex.split(body)
        assert args[:4] == ["hermes", "cron", "create", "0 7 * * *"]
        if hermes:
            task = parser.parse_args(args[1:])
            assert (
                task.skills == ["plan-action"]
                and task.timezone == "Europe/Zurich"
                and task.deliver == "local"
            )
    if kind == "routine" and i == 3 and hermes:
        for cmd in body.split("\n\n"):
            if cmd.startswith("hermes cron "):
                parser.parse_args(shlex.split(cmd)[1:])


with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=os.getenv("CHROME"))
    p = b.new_page(
        permissions=["clipboard-read", "clipboard-write"], reduced_motion="reduce"
    )
    p.set_default_timeout(5000)
    for path in ["fr/academie/", "de/akademie/", "en/academy/"]:
        p.goto(root + path)
        assert p.locator(".chapters .lesson").count() == 9
        with p.expect_download() as manual:
            p.locator(".manual a").click()
        assert (
            manual.value.path().read_text()
            == Path("dist", path[:2], "academy.txt").read_text()
        )
        with p.expect_download() as sample:
            p.locator('a[download="SKILL.md"]').click()
        check(sample.value.path().read_text(), "skill", 2)
        for kind in ("skill", "routine"):
            box = p.locator("#" + kind)
            for idx in range(4):
                box.locator("[data-format]").select_option(str(idx))
                body = box.locator("pre").text_content()
                assert body
                check(body, kind, idx)
                box.locator("[data-copy-action]").click()
                p.wait_for_function(
                    "async expected=>(await navigator.clipboard.readText())===expected",
                    arg=body,
                )
                with p.expect_download() as d:
                    box.locator("[data-download]").click()
                assert d.value.path().read_text() == body
            if kind == "skill":
                box.locator("#skill-0").fill("bad name")
                assert box.locator("[data-download]").is_disabled()
                box.locator("#skill-0").fill("plan-action")
                box.locator("#skill-4").fill("Ne pas inventer <texte> & vérifier.")
                box.locator("[data-format]").select_option("2")
                assert "<texte>" in box.locator("pre").inner_text()
            else:
                box.locator("#routine-2").select_option("weekdays")
                box.locator("#routine-4").fill("l'atelier de Zoé")
                box.locator("[data-format]").select_option("2")
                args = shlex.split(box.locator("pre").text_content())
                assert args[3] == "0 7 * * 1-5" and "l'atelier de Zoé" in args[4]
            if path.startswith("fr"):
                box.scroll_into_view_if_needed()
                p.evaluate("(id)=>document.getElementById(id).scrollIntoView()", kind)
                p.screenshot(path=images / (kind + ".png"))
        p.locator(".bonus>summary").click()
        p.locator(".swap").click()
        p.locator("#due-only").check()
        assert p.locator("[data-undated]:visible").count() == 0
        print(path, "8 copies and downloads, edits and filtering OK", flush=True)
    b.close()
if hermes:
    print("Hermes skill and cron parsers OK. No agent or schedule started.")
