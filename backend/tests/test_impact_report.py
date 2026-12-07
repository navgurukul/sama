"""Impact report links: presigning stored locations and the authenticated preview endpoint."""

import os
import unittest
import urllib.parse
from unittest import mock

from . import _env  # noqa: F401

from fastapi.testclient import TestClient

from app.api import legacy
from app.core import security as s
from app.integrations import storage
from app.main import app

FAKE_AWS = {
    "S3_BUCKET": "sama-ops",
    "S3_PREFIX": "",
    "AWS_REGION": "ap-south-1",
    "AWS_ACCESS_KEY_ID": "AKIAEXAMPLEEXAMPLE00",
    "AWS_SECRET_ACCESS_KEY": "example-secret-not-real",
    "AWS_SESSION_TOKEN": "",
}
STORED = "https://sama-ops.s3.ap-south-1.amazonaws.com/ngo_impact_reports/20261204/29fda331.pdf"


def bearer(email, role, ngo_id=""):
    return {"Authorization": "Bearer " + s.issue_token({"Email": email, "Role": role, "Ngo Id": ngo_id})}


class StoredLocationTests(unittest.TestCase):
    def test_parses_every_stored_shape(self):
        split = storage._split_stored_s3_location
        self.assertEqual(split(STORED), ("sama-ops", "ngo_impact_reports/20261204/29fda331.pdf"))
        self.assertEqual(split("https://s3.ap-south-1.amazonaws.com/sama-ops/a/b%20c.pdf"), ("sama-ops", "a/b c.pdf"))
        self.assertEqual(split("s3://sama-ops/a/b.pdf"), ("sama-ops", "a/b.pdf"))
        self.assertEqual(split("ngo_impact_reports/x.pdf"), (None, "ngo_impact_reports/x.pdf"))
        self.assertIsNone(split("https://drive.google.com/file/d/abc/view"))

    @mock.patch.dict(os.environ, FAKE_AWS)
    def test_presigns_s3_urls_and_keys(self):
        for value in (STORED, "ngo_impact_reports/20261204/29fda331.pdf"):
            url = storage.presign_stored_file(value)
            parsed = urllib.parse.urlparse(url)
            query = urllib.parse.parse_qs(parsed.query)
            self.assertIn("ngo_impact_reports/20261204/29fda331.pdf", parsed.path)
            self.assertIn("sama-ops", parsed.netloc + parsed.path)
            self.assertIn("X-Amz-Signature", query)
            self.assertIn("X-Amz-Expires", query)

    def test_other_links_and_blanks(self):
        self.assertEqual(storage.presign_stored_file(" https://drive.google.com/x "), "https://drive.google.com/x")
        self.assertIsNone(storage.presign_stored_file(""))
        self.assertIsNone(storage.presign_stored_file(None))


class ImpactReportEndpointTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.client = TestClient(app)

    def tearDown(self):
        os.environ["AUTH_MODE"] = "monitor"

    def get(self, rows, ngo_id="SAM-208", headers=None):
        with mock.patch.object(legacy, "_load_registration_list", return_value={"data": rows}), \
                mock.patch.dict(os.environ, FAKE_AWS):
            return self.client.get(f"/api/ngos/{ngo_id}/impact-report", headers=headers or {})

    def row(self, **extra):
        return {"Id": "SAM-208", "displayId": "SAM-208", "email": "ngo@example.org", **extra}

    def test_presigns_report_from_request_table(self):
        res = self.get([self.row(attached_email_link=STORED)], headers=bearer("ops@example.org", "ops"))
        self.assertEqual(res.status_code, 200)
        self.assertIn("X-Amz-Signature", res.json()["url"])

    def test_unfiltered_list_never_returns_another_ngos_report(self):
        rows = [
            {"Id": "SAM-1", "displayId": None, "impactReport": "https://drive.google.com/file/d/blank/view"},
            {"Id": "SAM-2", "displayId": None, "impactReport": "https://drive.google.com/file/d/other/view"},
            self.row(attached_email_link=STORED),
        ]
        res = self.get(rows)
        self.assertEqual(res.status_code, 200)
        self.assertIn("ngo_impact_reports/20261204/29fda331.pdf", res.json()["url"])
        self.assertEqual(self.get(rows[:2]).status_code, 404)

    def test_older_registration_drive_link_is_returned_as_is(self):
        res = self.get([{"Id": "SAM-9", "displayId": None, "impactReport": "https://drive.google.com/x"}], ngo_id="SAM-9")
        self.assertEqual(res.json()["url"], "https://drive.google.com/x")

    def test_missing_ngo_or_report_is_404(self):
        self.assertEqual(self.get([]).status_code, 404)
        self.assertEqual(self.get([self.row(attached_email_link="")]).status_code, 404)

    def test_enforce_mode_requires_login_and_own_ngo(self):
        os.environ["AUTH_MODE"] = "enforce"
        rows = [self.row(attached_email_link=STORED)]
        self.assertEqual(self.get(rows).status_code, 401)
        self.assertEqual(self.get(rows, headers=bearer("x@example.org", "ngo", "SAM-1")).status_code, 403)
        self.assertEqual(self.get(rows, headers=bearer("y@example.org", "ngo", "SAM-208")).status_code, 200)
        self.assertEqual(self.get(rows, headers=bearer("d@example.org", "doner")).status_code, 200)


class RegistrationRequiresReportTests(unittest.TestCase):
    def test_first_time_registration_without_report_is_rejected(self):
        client = TestClient(app)
        payload = {"type": "NGO", "requestType": "first-time", "organizationName": "New NGO", "file": ""}
        with mock.patch.object(legacy, "get_conn", side_effect=AssertionError("must not reach the database")):
            res = client.post("/ngo-exec?type=NGO", json=payload)
        self.assertEqual(res.status_code, 400)
        self.assertIn("impact report", res.json()["detail"])


class RegistrationFilterTests(unittest.TestCase):
    def test_filter_still_applies_when_merging_requests_fails(self):
        registrations = [{"id": "SAM-1"}, {"id": "SAM-101"}]

        class Cursor:
            calls = 0
            def __enter__(self): return self
            def __exit__(self, *a): return False
            def execute(self, *a, **k):
                Cursor.calls += 1
                if Cursor.calls > 1:
                    raise RuntimeError('column "contact_number" does not exist')
            def fetchall(self):
                return [dict.fromkeys(COLUMNS, None) | r for r in registrations]

        class Conn:
            def __enter__(self): return self
            def __exit__(self, *a): return False
            def cursor(self): return Cursor()
            def rollback(self): pass

        with mock.patch.object(legacy, "get_conn", Conn), mock.patch.object(legacy, "load_display_ids", return_value={}):
            rows = legacy._load_registration_list("SAM-101")["data"]
        self.assertEqual([r["Id"] for r in rows], ["SAM-101"])


COLUMNS = (
    "id organization_name registration_number primary_contact_name contact_number email operating_state location "
    "years_operating focus_area works_with_women infrastructure beneficiary_selection beneficiaries_count age_group "
    "primary_use expected_outcome laptop_tracking jobs_created previous_projects sufficient_staff impact_report status "
    "ngo_type laptop_require doner request_type ngo_requests tentative_refurb_completion"
).split()


if __name__ == "__main__":
    unittest.main()
