from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_analyze_endpoint():
    response = client.post(
        "/analyze",
        json={
            "text": "The Eiffel Tower is located in Paris."
        },
    )

    assert response.status_code == 200

    data = response.json()

    assert data["success"] is True
    assert "result" in data
    assert "sources" in data