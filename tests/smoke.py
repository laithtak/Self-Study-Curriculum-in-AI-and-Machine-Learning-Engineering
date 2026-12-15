"""Run after npm run build, with port 8765 free."""

import os
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.request
from contextlib import contextmanager

from playwright.sync_api import sync_playwright
from test_classroom import sample


@contextmanager
def serve(home, local):
    port = 8765 if local else 8877
    args = (
        ["uvicorn", "classroom:app", "--port", "8765"]
        if local
        else ["http.server", "8877", "--bind", "127.0.0.1", "-d", "dist"]
    )
    url = f"http://127.0.0.1:{port}"
    proc = subprocess.Popen(
        [sys.executable, "-m", *args],
        env={**os.environ, "HOME": home, "OPENAI_API_KEY": ""},
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    try:
        for _ in range(60):
            time.sleep(0.1)
            assert proc.poll() is None
            try:
                with urllib.request.urlopen(url) as response:
                    if local:
                        assert b'name="classroom"' in response.read()
                break
            except OSError:
                continue
        else:
            raise RuntimeError("Startup timeout")
        yield url
    finally:
        proc.terminate()
        proc.wait()


with tempfile.TemporaryDirectory() as home, sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page()
    page.set_default_timeout(3500)
    page.route("https://**", lambda r: r.abort())
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    calls = []
    page.on("request", lambda r: calls.append(r.url) if "/api/" in r.url else None)
    for mode in ("static", "local", "restart"):
        with serve(home, mode != "static") as url:
            page.goto(url)
            page.get_by_text("Weekly learning", exact=True).first.click()
            page.get_by_text("MML optimization", exact=True).first.click()
            if mode == "static":
                assert not calls and not page.locator(".studio").count()
                page.locator(".task input").first.check()
                continue
            if mode == "restart":
                page.get_by_text("Correct · Practice only").wait_for()
                assert page.locator("textarea").input_value() == "Remember"
                page.get_by_text("vertex").wait_for()
                continue
            page.locator(".studio input[type=file]").set_input_files(
                {"name": "demo.pdf", "mimeType": "application/pdf", "buffer": sample()}
            )
            page.get_by_text("Start guided lecture").click()
            page.get_by_placeholder("Annotate this step").fill("vertex")
            page.get_by_text("Add label").click()
            page.get_by_placeholder("Ask about your source").fill("gradient")
            page.get_by_text("Ask", exact=True).click()
            page.get_by_text("Closest passage", exact=False).first.wait_for()
            page.locator("textarea").fill("Remember")
            page.get_by_text("Save notes").click()
            for _ in range(4):
                page.get_by_text("Continue lecture", exact=False).click()
            page.get_by_placeholder("Your answer").fill("1.5")
            page.get_by_text("Check recall").click()
            page.get_by_text("Correct · Practice only").wait_for()
    assert not errors, errors
    print("Static, local and restart passed")
