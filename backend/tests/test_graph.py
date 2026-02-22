import pytest
from schemas.analyze import AnalyzeRequest
from agents.graph import smart_scm_graph

def test_graph_execution():
    request_data = AnalyzeRequest(
        last_30_days_demand=[100.0, 110.0, 105.0],
        trend_multiplier=1.1,
        on_time_rate=0.85,
        weather_severity=0.2,
        news_sentiment_negative=0.1,
        port_congestion_index=0.3,
        quantity=5000.0,
        expiry_days_remaining=10,
        storage_cost_per_day=0.05,
        cold_chain_risk_multiplier=1.2,
        current_stock=2000.0,
        incoming_supply=500.0,
        alternate_supplier_risk=0.1,
        cost_primary=1000.0,
        cost_alternate=1050.0
    )
    
    initial_state = {
        "request": request_data,
        "alerts": []
    }
    
    result = smart_scm_graph.invoke(initial_state)
    
    assert "supplier_risk" in result
    assert result["supplier_risk"] is not None
    
    assert "forecast" in result
    assert result["forecast"] is not None
    
    assert "inventory_analysis" in result
    assert result["inventory_analysis"] is not None
    
    assert "stockout_result" in result
    assert result["stockout_result"] is not None
    
    assert "optimization_result" in result
    assert result["optimization_result"] is not None
