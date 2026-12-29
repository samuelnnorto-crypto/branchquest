"""Run against a local HTTP server, or pass an explicit URL ending in /."""

from pathlib import Path
import sys
from playwright.sync_api import sync_playwright

home = Path(__file__).resolve().parents[1]


def test(p, root, name):
    p.goto(root, wait_until="networkidle")
    click = lambda selector: p.locator(selector).click()

    def to(scene):
        click('.choices [data-to="' + scene + '"]')

    def plate(code):
        for k in code.split():
            click('[data-tile="' + k + '"]')
        click("#check")

    def bell():
        for i in range(3):
            for count in range(3 - i):
                click(f'[data-bell="{i}"][data-change="1"]')
        click("#check")

    def solve(b):
        bell() if b else plate("moon wave gull")

    def check():
        assert p.evaluate("document.body.scrollWidth<=innerWidth")

    view = lambda w: p.set_viewport_size({"width": w, "height": 852})
    p.emulate_media(reduced_motion="reduce")
    view(390)
    click("#lang")
    check()
    assert p.locator("h1").inner_text() == "雾港末班船"
    click("#markers .tower")
    plate("wave moon gull")
    assert p.locator("#message").inner_text()
    click("#hint")
    click("#undo")
    click("#lang")
    to("smith")
    click("#check")
    assert p.locator("#message").inner_text()
    click("#clear")
    click("#hint")
    click("#restart")
    click("#confirm")
    for idx, (first, stop) in enumerate(
        [
            ("tower", "windows"),
            ("smith", "flotilla"),
            ("tower", "door"),
            ("tower", "morning"),
            ("smith", "door"),
            ("smith", "morning"),
        ]
    ):
        view([1360, 320, 390, 820, 1024, 1450][idx])
        if idx:
            click("#again")
        to(first)
        check()
        solve(first == "smith")
        assert p.locator("#kit span").count() == 1
        if idx == 0:
            p.reload(wait_until="networkidle")
            assert (
                p.locator("#kit span").count() == 1
                and p.locator("h1").inner_text() == "A street made of light"
            )
        if stop in ["door", "morning"]:
            to("towerLate" if first == "smith" else "smithLate")
            if idx == 3:
                click("#lang")
            solve(first == "tower")
            assert p.locator("#kit span").count() == 2
            if idx == 3:
                click("#lang")
        to(stop)
        check()
        assert p.locator("#world").get_attribute("data-end") == str(
            ["windows", "flotilla", "door", "morning"].index(stop) + 1
        )
        if idx == 2:
            click("#undo")
            to(stop)
    click("#collection")
    assert p.locator(".entry.found").count() == 4
    p.keyboard.press("Escape")
    click("#routes")
    p.wait_for_url("**/docs/routes.html")
    assert p.locator("[data-path]").count() == 6
    click('[data-path="3"]')
    click("#fault")
    assert "Unreachable windows" in p.locator("#trace").inner_text()
    click("#lang")
    click("#fault")
    assert "通过" in p.locator("#trace").inner_text()
    view(320)
    check()
    click("#return")
    p.wait_for_function("document.getElementById('book')?.textContent.includes('4 / 4')")
    assert p.locator("#book").text_content().strip().endswith("4 / 4"), (
        p.url,
        p.locator("#book").inner_text(),
        p.evaluate("localStorage.getItem('branchquest.ferry.v1')"),
    )
    assert p.locator("#world").get_attribute("data-end") == "4"
    p.evaluate("localStorage.setItem('branchquest.ferry.v1','bad json')")
    p.reload(wait_until="networkidle")
    assert p.locator("h1").inner_text() == "The Last Ferry"
    print(
        "PASS",
        name,
        "6 routes, wrong answers, back, restore, locale, corrupted save, graph mutation",
        flush=True,
    )


if __name__ == "__main__":
    root = (sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8000/").rstrip("/") + "/"
    with sync_playwright() as pw:
        for name in ["chromium", "firefox", "webkit"]:
            b = getattr(pw, name).launch()
            errors = []
            p = b.new_page()
            p.on("pageerror", lambda e: errors.append(str(e)))
            p.set_default_timeout(16000)
            test(p, root, name)
            assert not errors, errors
            b.close()
