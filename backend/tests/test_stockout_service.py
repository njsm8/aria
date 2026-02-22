import pytest
from fastapi.testclient import TestClient
from main import app
from schemas.stockout import StockoutRequest
from services.stockout_service import calculate_stockout

client = TestClient(app)

def test_stockout_logic_no_stockout():
    req = StockoutRequest(
        current_stock=100.0,
        incoming_supply=50.0,
        daily_forecast_value=10.0
    )
    result = calculate_stockout(req)
    # Total available: 150. Forecast: 10. 
    # 150 / 10 = 15. Forecast (10) <= Total (150), so LOW.
    assert abs(result.days_until_stockout - 15.0) < 1e-5
    assert result.stockout_risk == "LOW"

def test_api_stockout_no_stockout():
    payload = {
        "current_stock": 200.0,
        "incoming_supply": 0.0,
        "daily_forecast_value": 20.0
    }
    response = client.post("/api/v1/stockout", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "success"
    assert abs(data["data"]["days_until_stockout"] - 10.0) < 1e-5
    assert data["data"]["stockout_risk"] == "LOW"

def test_api_stockout_immediate_stockout():
    # forecast > total_available
    payload = {
        "current_stock": 10.0,
        "incoming_supply": 5.0,
        "daily_forecast_value": 20.0
    }
    response = client.post("/api/v1/stockout", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["data"]["stockout_risk"] == "HIGH"
    # 15 / 20 = 0.75
    assert abs(data["data"]["days_until_stockout"] - 0.75) < 1e-5

def test_api_stockout_zero_forecast():
    # Division by zero scenario protection
    payload = {
        "current_stock": 50.0,
        "incoming_supply": 50.0,
        "daily_forecast_value": 0.0
    }
    response = client.post("/api/v1/stockout", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["data"]["stockout_risk"] == "LOW"
    assert data["data"]["days_until_stockout"] is None

def test_api_stockout_zero_stock():
    # Stock is zero, forecast is non-zero
    payload = {
        "current_stock": 0.0,
        "incoming_supply": 0.0,
        "daily_forecast_value": 15.0
    }
    response = client.post("/api/v1/stockout", json=payload)
    assert response.status_code == 200
    data = response.json()
    
    assert data["data"]["stockout_risk"] == "HIGH" # 15 > 0. HIGH risk.
    assert data["data"]["days_until_stockout"] == 0.0
