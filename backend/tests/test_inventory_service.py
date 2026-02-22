import pytest
from fastapi.testclient import TestClient
from main import app
from schemas.inventory import InventoryAnalysisRequest
from services.inventory_service import analyze_inventory_risk

client = TestClient(app)

def test_inventory_logic_happy_path():
    req = InventoryAnalysisRequest(
        quantity=500.0,
        expiry_days_remaining=20,
        storage_cost_per_day=0.1,
        cold_chain_risk_multiplier=1.2
    )
    result = analyze_inventory_risk(req)
    
    assert result.status == "SAFE"
    # spoilage_risk = 1 / 20 = 0.05
    assert abs(result.spoilage_risk - 0.05) < 1e-5
    # effective_spoilage_risk = 0.05 * 1.2 = 0.06
    assert abs(result.effective_spoilage_risk - 0.06) < 1e-5
    # storage = 500 * 0.1 * 20 = 1000
    assert abs(result.estimated_storage_cost - 1000.0) < 1e-5

def test_api_inventory_happy_path():
    payload = {
        "quantity": 1000.0,
        "expiry_days_remaining": 10,
        "storage_cost_per_day": 0.5,
        "cold_chain_risk_multiplier": 1.0
    }
    response = client.post("/api/v1/inventory/analysis", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "success"
    assert data["data"]["status"] == "WARNING"
    assert abs(data["data"]["spoilage_risk"] - 0.1) < 1e-5
    assert abs(data["data"]["estimated_storage_cost"] - 5000.0) < 1e-5

def test_api_inventory_expiry_zero():
    payload = {
        "quantity": 500.0,
        "expiry_days_remaining": 0,
        "storage_cost_per_day": 0.2
    }
    response = client.post("/api/v1/inventory/analysis", json=payload)
    assert response.status_code == 200
    data = response.json()
    
    assert data["data"]["status"] == "CRITICAL"
    # Div by zero handled smoothly, spoilage hardcapped at 1.0
    assert data["data"]["spoilage_risk"] == 1.0
    assert data["data"]["estimated_storage_cost"] == 0.0

def test_api_inventory_expiry_negative():
    payload = {
        "quantity": 200.0,
        "expiry_days_remaining": -5,
        "storage_cost_per_day": 1.0
    }
    response = client.post("/api/v1/inventory/analysis", json=payload)
    assert response.status_code == 200
    data = response.json()
    
    assert data["data"]["status"] == "CRITICAL"
    assert data["data"]["spoilage_risk"] == 1.0
    assert data["data"]["estimated_storage_cost"] == 0.0

def test_api_inventory_high_cold_chain_multiplier():
    payload = {
        "quantity": 100.0,
        "expiry_days_remaining": 2,
        "storage_cost_per_day": 0.1,
        "cold_chain_risk_multiplier": 5.0
    }
    response = client.post("/api/v1/inventory/analysis", json=payload)
    assert response.status_code == 200
    data = response.json()
    
    assert data["data"]["status"] == "CRITICAL"
    # 1/2 = 0.5. 0.5 * 5.0 = 2.5 effective risk
    assert abs(data["data"]["spoilage_risk"] - 0.5) < 1e-5
    assert abs(data["data"]["effective_spoilage_risk"] - 2.5) < 1e-5
