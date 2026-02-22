import pytest
from fastapi.testclient import TestClient
from main import app
from schemas.optimization import OptimizationRequest
from services.optimization_service import evaluate_supplier_switch

client = TestClient(app)

def test_logic_switch_triggered():
    req = OptimizationRequest(
        primary_supplier_risk=0.7,
        alternate_supplier_risk=0.5,
        cost_primary=100.0,
        cost_alternate=110.0, # 10% increase, <= 15% boundary
        stockout_risk="HIGH"
    )
    result = evaluate_supplier_switch(req)
    assert result.recommend_switch is True
    assert "within 15% margin" in result.reasoning

def test_logic_cost_too_high():
    req = OptimizationRequest(
        primary_supplier_risk=0.7,
        alternate_supplier_risk=0.5,
        cost_primary=100.0,
        cost_alternate=120.0, # 20% increase, fails boundary
        stockout_risk="HIGH"
    )
    result = evaluate_supplier_switch(req)
    assert result.recommend_switch is False
    assert "exceeds" in result.reasoning

def test_logic_no_risk():
    req = OptimizationRequest(
        primary_supplier_risk=0.5, # Under 0.6 bounds
        alternate_supplier_risk=0.3,
        cost_primary=100.0,
        cost_alternate=105.0,
        stockout_risk="LOW"
    )
    result = evaluate_supplier_switch(req)
    assert result.recommend_switch is False
    assert "acceptable" in result.reasoning

def test_logic_alternate_worse():
    req = OptimizationRequest(
        primary_supplier_risk=0.7,
        alternate_supplier_risk=0.8, # Worse than primary
        cost_primary=100.0,
        cost_alternate=105.0,
        stockout_risk="HIGH"
    )
    result = evaluate_supplier_switch(req)
    assert result.recommend_switch is False
    assert "not lower" in result.reasoning

def test_api_optimization_endpoint_happy_path():
    payload = {
        "primary_supplier_risk": 0.8,
        "alternate_supplier_risk": 0.4,
        "cost_primary": 5000.0,
        "cost_alternate": 5500.0, # 10% higher exactly
        "stockout_risk": "HIGH"
    }
    response = client.post("/api/v1/optimization/evaluate", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "success"
    assert data["data"]["recommend_switch"] is True
