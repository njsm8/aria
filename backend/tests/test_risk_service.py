import pytest
from fastapi.testclient import TestClient
from main import app
from schemas.risk import RiskCalculationRequest
from services.risk_service import calculate_risk_score

client = TestClient(app)

def test_risk_service_logic_happy_path():
    req = RiskCalculationRequest(
        on_time_rate=0.9,
        weather_severity=0.1,
        news_sentiment_negative=0.2,
        port_congestion_index=0.3
    )
    score = calculate_risk_score(req)
    # Expected logic check: 
    # 0.4 * (1 - 0.9) + 0.2 * 0.1 + 0.2 * 0.2 + 0.2 * 0.3 
    # = 0.04 + 0.02 + 0.04 + 0.06 = 0.16
    assert abs(score - 0.16) < 1e-5

def test_api_risk_calculate_happy_path():
    payload = {
        "on_time_rate": 0.8,
        "weather_severity": 0.5,
        "news_sentiment_negative": 0.1,
        "port_congestion_index": 0.4
    }
    response = client.post("/api/v1/risk/calculate", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "success"
    assert "risk_score" in data["data"]
    assert "meta" in data
    
    # Expected logic check: 0.4*(0.2) + 0.2*0.5 + 0.2*0.1 + 0.2*0.4
    # = 0.08 + 0.10 + 0.02 + 0.08 = 0.28
    assert abs(data["data"]["risk_score"] - 0.28) < 1e-5

def test_api_risk_calculate_missing_field():
    payload = {
        "on_time_rate": 0.8,
        "weather_severity": 0.5,
        # missing news_sentiment_negative entirely
        "port_congestion_index": 0.4
    }
    response = client.post("/api/v1/risk/calculate", json=payload)
    
    assert response.status_code == 400
    data = response.json()
    assert data["status"] == "error"
    assert data["error_code"] == "VALIDATION_ERROR"
    assert "details" in data

def test_api_risk_calculate_edge_case():
    # Extreme edge case values indicating max possible risk limit calculation
    payload = {
        "on_time_rate": 0.0,
        "weather_severity": 1.0,
        "news_sentiment_negative": 1.0,
        "port_congestion_index": 1.0
    }
    response = client.post("/api/v1/risk/calculate", json=payload)
    
    assert response.status_code == 200
    data = response.json()
    # 0.4*(1.0) + 0.2*(1.0) + 0.2*(1.0) + 0.2*(1.0) = 1.0
    assert abs(data["data"]["risk_score"] - 1.0) < 1e-5
