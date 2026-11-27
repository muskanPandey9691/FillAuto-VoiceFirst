from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def payload():
    return {
        "language": "hi-IN",
        "full_name": "Rahul Sharma",
        "date_of_birth": "15 August 2005",
        "mobile": "9876543210",
        "state": "Madhya Pradesh",
        "district": "Bhopal",
        "annual_income": "120000",
        "institution": "Government College",
        "course": "BTech Computer Science",
        "confirmed": True
    }

def test_health():
    r = client.get("/api/health")
    assert r.status_code == 200
    assert r.json()["status"] == "ok"

def test_requires_confirmation():
    data = payload()
    data["confirmed"] = False
    assert client.post("/api/applications", json=data).status_code == 400

def test_rejects_invalid_mobile():
    data = payload()
    data["mobile"] = "123"
    assert client.post("/api/applications", json=data).status_code == 422
