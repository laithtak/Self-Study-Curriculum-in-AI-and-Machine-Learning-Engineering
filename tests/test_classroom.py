import os
import tempfile
import unittest
from io import BytesIO
from pathlib import Path
from unittest.mock import patch

from fastapi.testclient import TestClient
from reportlab.pdfgen.canvas import Canvas

import classroom as c


def sample():
    buf = BytesIO()
    pdf = Canvas(buf)
    pdf.drawString(40, 700, "Optimization notes")
    pdf.showPage()
    pdf.drawString(
        40,
        700,
        "Gradient descent subtracts the learning rate times the gradient. Scaling changes curvature.",
    )
    pdf.save()
    return buf.getvalue()


class Classroom(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.enterContext(patch.object(c, "data", Path(tmp.name)))
        self.client = TestClient(
            c.app, base_url="http://" + c.host, headers={"x-classroom": c.token}
        )
        self.url = "/api/s1-w6"

    def test_security(self):
        for h in [
            {"origin": "https://example.org"},
            {"host": "other"},
            {"x-classroom": "bad"},
        ]:
            self.assertEqual(self.client.get(self.url, headers=h).status_code, 403)
        self.assertEqual(
            self.client.put(self.url + "?name=x", content=b"bad").status_code, 422
        )
        self.assertEqual(self.client.get("/api/s5-w1").status_code, 404)

    def test_session(self):
        self.assertEqual(len(c.weeks), 96)
        s = self.client.put(self.url + "?name=demo.pdf", content=sample()).json()
        self.assertEqual(s["citation"]["page"], 2)

        def act(command, text="", cloud=False):
            nonlocal s
            r = self.client.post(
                self.url,
                json={
                    "revision": s["revision"],
                    "command": command,
                    "text": text,
                    "cloud": cloud,
                },
            )
            self.assertEqual(r.status_code, 200, r.text)
            s = r.json()

        act("advance")
        act("ask", "curvature")
        self.assertEqual(s["step"], 0)
        self.assertEqual(s["log"][-1]["citation"]["page"], 2)
        with patch.object(c, "generate", return_value="Sample explanation") as mock:
            act("ask", "gradient", True)
            mock.assert_called_once()
        act("mark", "Point A")
        act("notes", "Review slope")
        for _ in range(4):
            act("advance")
        act("quiz", "1.5")
        self.assertTrue(s["attempts"][0]["correct"])
        self.assertEqual(self.client.get(self.url).json(), s)
        self.assertEqual(
            self.client.post(
                self.url, json={"revision": 1, "command": "advance"}
            ).status_code,
            409,
        )

    def test_progress(self):
        saved = {"s1-w6": {"review": True}}
        self.assertEqual(self.client.post("/progress", json=saved).json(), saved)
        self.assertEqual(self.client.post("/progress", json={}).json(), saved)

    def test_no_key(self):
        with (
            patch.dict(os.environ, {"OPENAI_API_KEY": ""}),
            self.assertRaises(c.HTTPException),
        ):
            c.generate({})

    def test_provider_contract(self):
        from threading import BoundedSemaphore

        response = c.httpx.Response(
            200,
            request=c.httpx.Request("POST", "https://example.org"),
            json={
                "status": "completed",
                "output": [
                    {
                        "type": "message",
                        "content": [{"type": "output_text", "text": "Explanation"}],
                    }
                ],
            },
        )
        with (
            patch.dict(os.environ, {"OPENAI_API_KEY": "test-only"}),
            patch.object(c, "budget", BoundedSemaphore(1)),
            patch.object(c.httpx, "post", return_value=response) as send,
        ):
            self.assertEqual(c.generate({"question": "test"}), "Explanation")
            self.assertFalse(send.call_args.kwargs["json"]["store"])
            with self.assertRaises(c.HTTPException):
                c.generate({})
            send.assert_called_once()
