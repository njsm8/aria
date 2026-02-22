import pytest
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

# Shared base payload used across multiple tests
BASE_PAYLOAD = {
    "last_30_days_demand": [100.0, 110.0, 105.0],
    "on_time_rate": 0.85,
    "weather_severity": 0.2,
    "news_sentiment_negative": 0.1,
    "port_congestion_index": 0.3,
    "quantity": 5000.0,
    "expiry_days_remaining": 10,
    "storage_cost_per_day": 0.05,
    "current_stock": 2000.0,
    "incoming_supply": 500.0,
    "alternate_supplier_risk": 0.1,
    "cost_primary": 1000.0,
    "cost_alternate": 1050.0,
}


def test_analyze_route_success_no_scenario():
    """Happy path — no scenario overrides. Verifies structure and base risk formula."""
    response = client.post("/api/v1/analyze", json=BASE_PAYLOAD)

    assert response.status_code == 200
    data = response.json()

    assert data["status"] == "success"
    assert "risk_result" in data["data"]
    assert "forecast_result" in data["data"]
    assert "inventory_result" in data["data"]
    assert "stockout_result" in data["data"]
    assert "optimization_result" in data["data"]

    # No override: weather_severity = 0.2 (base value)
    # 0.4(1-0.85) + 0.2(0.2) + 0.2(0.1) + 0.2(0.3) = 0.06 + 0.04 + 0.02 + 0.06 = 0.18
    risk_val = data["data"]["risk_result"]["supplier_risk"]
    assert abs(risk_val - 0.18) < 1e-4


def test_analyze_route_scenario_weather_override():
    """Scenario: weather_severity_override elevates risk above base value."""
    payload = {
        **BASE_PAYLOAD,
        "scenario": {
            "weather_severity_override": 0.9
        }
    }

    response = client.post("/api/v1/analyze", json=payload)

    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "success"

    # Override applied: weather = 0.9 (not base 0.2)
    # 0.4(1-0.85) + 0.2(0.9) + 0.2(0.1) + 0.2(0.3) = 0.06 + 0.18 + 0.02 + 0.06 = 0.32
    risk_val = data["data"]["risk_result"]["supplier_risk"]
    assert abs(risk_val - 0.32) < 1e-4


def test_analyze_route_scenario_trend_override():
    """Scenario: trend_multiplier raises forecast above base 1x demand."""
    payload = {
        **BASE_PAYLOAD,
        "scenario": {
            "trend_multiplier": 2.0
        }
    }

    response = client.post("/api/v1/analyze", json=payload)

    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "success"

    # mean([100,110,105]) = 105.0 * trend 2.0 = 210.0
    forecast_val = data["data"]["forecast_result"]["daily_forecast_value"]
    assert abs(forecast_val - 210.0) < 1e-4


def test_analyze_route_scenario_all_overrides():
    """Scenario: all three overrides provided simultaneously — each takes effect."""
    payload = {
        **BASE_PAYLOAD,
        "scenario": {
            "trend_multiplier": 1.5,
            "weather_severity_override": 0.9,
            "cold_chain_multiplier": 2.0
        }
    }

    response = client.post("/api/v1/analyze", json=payload)

    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "success"

    # Risk: override weather 0.9 → 0.4(0.15)+0.2(0.9)+0.2(0.1)+0.2(0.3) = 0.32
    risk_val = data["data"]["risk_result"]["supplier_risk"]
    assert abs(risk_val - 0.32) < 1e-4

    # Forecast: mean=105 * trend 1.5 = 157.5
    forecast_val = data["data"]["forecast_result"]["daily_forecast_value"]
    assert abs(forecast_val - 157.5) < 1e-4

    # Inventory: cold_chain_multiplier 2.0 → effective_spoilage_risk = base * 2.0
    inv = data["data"]["inventory_result"]
    assert abs(inv["effective_spoilage_risk"] - inv["spoilage_risk"] * 2.0) < 1e-4


def test_analyze_route_scenario_empty_overrides():
    """Scenario object present but all fields None — behaves same as no scenario."""
    payload = {
        **BASE_PAYLOAD,
        "scenario": {}
    }

    response = client.post("/api/v1/analyze", json=payload)

    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "success"

    # No overrides applied — base weather 0.2 used
    risk_val = data["data"]["risk_result"]["supplier_risk"]
    assert abs(risk_val - 0.18) < 1e-4


def test_analyze_route_missing_fields():
    """Missing required fields returns structured 400 VALIDATION_ERROR."""
    payload = {
        "last_30_days_demand": [100.0],
    }
    response = client.post("/api/v1/analyze", json=payload)
    assert response.status_code == 400
    assert response.json()["error_code"] == "VALIDATION_ERROR"
