"""Backend API tests for NeuroEnglish landing page."""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://neuroenglish-landing.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture
def api_client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---- Health / Root ----
class TestHealth:
    def test_root_ok(self, api_client):
        r = api_client.get(f"{API}/")
        assert r.status_code == 200
        data = r.json()
        assert data.get("status") == "ok"


# ---- POST /api/leads ----
class TestLeadsCreate:
    def test_create_lead_success(self, api_client):
        # capture count before
        before = api_client.get(f"{API}/leads/count").json()["count"]

        unique = uuid.uuid4().hex[:8]
        payload = {
            "name": f"TEST_User_{unique}",
            "english_level": "Начинаещ",
            "phone": "+359888123456",
            "email": f"test_{unique}@example.com",
            "source_button": "Hero — Запиши се за диагностика",
        }
        r = api_client.post(f"{API}/leads", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        # response shape
        assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
        assert data["name"] == payload["name"]
        assert data["english_level"] == payload["english_level"]
        assert data["phone"] == payload["phone"]
        assert data["email"] == payload["email"]
        assert data["source_button"] == payload["source_button"]
        assert "created_at" in data
        # external forwarding fields exist
        assert "external_forwarded" in data
        assert "external_status" in data
        # example.com/submit returns 405 typically → forwarded False but no exception
        assert data["external_forwarded"] is False
        # status_code may be 405 or None depending on env; verify it didn't crash
        assert data["external_status"] in (405, 404, 200, 403, None)

        # persistence: count should increment
        after = api_client.get(f"{API}/leads/count").json()["count"]
        assert after == before + 1, f"count did not increment: before={before}, after={after}"

    def test_create_lead_all_levels(self, api_client):
        for lvl in ["Начинаещ", "Средно ниво", "Напреднал", "Не знам нивото си"]:
            unique = uuid.uuid4().hex[:8]
            r = api_client.post(f"{API}/leads", json={
                "name": f"TEST_Lvl_{unique}",
                "english_level": lvl,
                "phone": "0888111222",
                "email": f"lvl_{unique}@example.com",
                "source_button": "Header — Запиши се",
            })
            assert r.status_code == 200, f"level {lvl} failed: {r.text}"
            assert r.json()["english_level"] == lvl

    def test_invalid_email_rejected(self, api_client):
        r = api_client.post(f"{API}/leads", json={
            "name": "TEST_BadEmail",
            "english_level": "Начинаещ",
            "phone": "0888111222",
            "email": "not-an-email",
            "source_button": "Header",
        })
        assert r.status_code == 422

    def test_missing_name_rejected(self, api_client):
        r = api_client.post(f"{API}/leads", json={
            "english_level": "Начинаещ",
            "phone": "0888111222",
            "email": "ok@example.com",
            "source_button": "Header",
        })
        assert r.status_code == 422

    def test_empty_name_rejected(self, api_client):
        r = api_client.post(f"{API}/leads", json={
            "name": "",
            "english_level": "Начинаещ",
            "phone": "0888111222",
            "email": "ok@example.com",
            "source_button": "Header",
        })
        assert r.status_code == 422

    def test_missing_source_button_rejected(self, api_client):
        r = api_client.post(f"{API}/leads", json={
            "name": "TEST_NoSource",
            "english_level": "Начинаещ",
            "phone": "0888111222",
            "email": "ok@example.com",
        })
        assert r.status_code == 422


# ---- External forwarding tolerance ----
class TestExternalForward:
    def test_external_failure_does_not_break_api(self, api_client):
        """EXTERNAL_FORM_URL is placeholder https://example.com/submit which returns 405.
        API must still return 200 and persist the lead."""
        unique = uuid.uuid4().hex[:8]
        r = api_client.post(f"{API}/leads", json={
            "name": f"TEST_ExtFail_{unique}",
            "english_level": "Напреднал",
            "phone": "0888333444",
            "email": f"ext_{unique}@example.com",
            "source_button": "Final CTA — Запиши се за диагностика",
        })
        assert r.status_code == 200
        data = r.json()
        assert data["external_forwarded"] is False


# ---- Count endpoint ----
class TestLeadsCount:
    def test_count_returns_int(self, api_client):
        r = api_client.get(f"{API}/leads/count")
        assert r.status_code == 200
        assert isinstance(r.json().get("count"), int)
