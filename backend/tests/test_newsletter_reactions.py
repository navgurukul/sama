import unittest

from . import _env

import psycopg
from fastapi.testclient import TestClient

from app.main import app

URL = "/api/public/newsletter/reactions"
A, B = "a" * 20, "b" * 20


class ReactionValidationTests(unittest.TestCase):
    def test_bad_input_is_rejected_before_the_database(self):
        good = {"post": "janki", "kind": "cheer", "on": True, "visitor": A}
        client = TestClient(app)
        for bad in ({"post": "x'; DROP"}, {"kind": "angry"}, {"visitor": "short"}, {"post": "a" * 61}):
            self.assertEqual(client.post(URL, json={**good, **bad}).status_code, 422)


@unittest.skipUnless(_env.TEST_DATABASE_URL, "set SAMA_TEST_DATABASE_URL to a throwaway database")
class ReactionCountTests(unittest.TestCase):
    def setUp(self):
        with psycopg.connect(_env.TEST_DATABASE_URL) as conn:
            conn.execute("CREATE SCHEMA IF NOT EXISTS sama_test")
            conn.execute("DROP TABLE IF EXISTS sama_test.newsletter_reactions")
        self.client = TestClient(app)

    def react(self, visitor, on=True, kind="cheer"):
        res = self.client.post(URL, json={"post": "janki", "kind": kind, "on": on, "visitor": visitor})
        self.assertEqual(res.status_code, 200)
        return res.json()["count"]

    def test_counts(self):
        self.assertEqual(self.client.get(URL).json(), {"counts": {}})
        self.assertEqual(self.react(A), 1)
        self.assertEqual(self.react(A), 1)  # the same reader counts once
        self.assertEqual(self.react(B), 2)
        self.assertEqual(self.react(B, kind="insp"), 1)
        self.assertEqual(self.react(A, on=False), 1)
        self.assertEqual(self.client.get(URL).json(), {"counts": {"janki": {"cheer": 1, "insp": 1}}})


if __name__ == "__main__":
    unittest.main()
