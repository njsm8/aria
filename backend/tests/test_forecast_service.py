import pytest
from fastapi.testclient import TestClient
from main import app
from schemas.forecast import ForecastRequest
from services.forecast_service import calculate_forecast

client = TestClient(app)

def test_forecast_logic_happy_path():
    req = ForecastRequest(
        last_30_days_demand=[100.0, 200.0, 300.0],
        trend_multiplier=1.5
    )
    result = calculate_forecast(req)
    # mean is 200.0, 200.0 * 1.5 = 300.0
    assert abs(result.daily_forecast_value - 300.0) < 1e-5
    assert len(result.next_7_days_forecast) == 7
    assert all(abs(v - 300.0) < 1e-5 for v in result.next_7_days_forecast)
    assert result.confidence_level == "medium"

def test_api_forecast_happy_path():
    payload = {
        "last_30_days_demand": [50.0, 100.0, 150.0],
        "trend_multiplier": 1.2
    }
    response = client.post("/api/v1/forecast", json=payload)
    assert response.status_code == 200
    data = response.json()
    
    assert data["status"] == "success"
    # mean is 100, 100 * 1.2 = 120
    assert abs(data["data"]["daily_forecast_value"] - 120.0) < 1e-5
    assert data["data"]["confidence_level"] == "medium"
    assert len(data["data"]["next_7_days_forecast"]) == 7

def test_api_forecast_empty_demand_list():
    payload = {
        "last_30_days_demand": [],
        "trend_multiplier": 1.0
    }
    response = client.post("/api/v1/forecast", json=payload)
    
    # Should trigger validation error due to min_items=1 or internal 500
    # In our schema we defined min_items=1 => 400 VALIDATION_ERROR
    assert response.status_code == 400
    data = response.json()
    assert data["status"] == "error"
    assert data["error_code"] == "VALIDATION_ERROR"
    assert "last_30_days_demand" in data["details"]

def test_api_forecast_invalid_multiplier():
    payload = {
        "last_30_days_demand": [10.0, 20.0],
        "trend_multiplier": -0.5
    }
    response = client.post("/api/v1/forecast", json=payload)
    
    # Should trigger validation error due to ge=0.0
    assert response.status_code == 400
    assert response.json()["error_code"] == "VALIDATION_ERROR"

def test_api_forecast_extreme_demand_spike():
    payload = {
        "last_30_days_demand": [10.0, 20.0, 1000000.0],
        "trend_multiplier": 2.5
    }
    response = client.post("/api/v1/forecast", json=payload)
    
    assert response.status_code == 200
    data = response.json()
    # mean is (1000030) / 3 = 333343.3333... * 2.5 = 833358.3333...
    assert data["data"]["daily_forecast_value"] > 800000
    assert data["data"]["confidence_level"] == "medium"

