from typing import Dict, Any
from agents.state import OrchestrationState
from services.risk_service import calculate_risk_score
from services.forecast_service import calculate_forecast
from services.inventory_service import analyze_inventory_risk
from services.stockout_service import calculate_stockout
from services.optimization_service import evaluate_supplier_switch

from schemas.risk import RiskCalculationRequest
from schemas.forecast import ForecastRequest
from schemas.inventory import InventoryAnalysisRequest
from schemas.stockout import StockoutRequest
from schemas.optimization import OptimizationRequest


def risk_node(state: OrchestrationState) -> Dict[str, Any]:
    """
    Reads request from state. Returns only the key it produces: supplier_risk.
    LangGraph merges this partial dict back into the running state.
    """
    req = state["request"]
    weather = req.weather_severity_override if req.weather_severity_override is not None else req.weather_severity

    risk_req = RiskCalculationRequest(
        on_time_rate=req.on_time_rate,
        weather_severity=weather,
        news_sentiment_negative=req.news_sentiment_negative,
        port_congestion_index=req.port_congestion_index
    )
    score = calculate_risk_score(risk_req)

    return {"supplier_risk": score}


def forecast_node(state: OrchestrationState) -> Dict[str, Any]:
    """
    Reads request from state. Returns only the key it produces: forecast.
    """
    req = state["request"]
    trend = req.trend_multiplier if req.trend_multiplier is not None else 1.0

    forecast_req = ForecastRequest(
        last_30_days_demand=req.last_30_days_demand,
        trend_multiplier=trend
    )
    result = calculate_forecast(forecast_req)

    return {"forecast": result.dict()}


def inventory_node(state: OrchestrationState) -> Dict[str, Any]:
    """
    Reads request from state. Returns only the key it produces: inventory_analysis.
    """
    req = state["request"]
    cc_multiplier = req.cold_chain_multiplier if req.cold_chain_multiplier is not None else 1.0

    inv_req = InventoryAnalysisRequest(
        quantity=req.quantity,
        expiry_days_remaining=req.expiry_days_remaining,
        storage_cost_per_day=req.storage_cost_per_day,
        cold_chain_risk_multiplier=cc_multiplier
    )
    result = analyze_inventory_risk(inv_req)

    return {"inventory_analysis": result.dict()}


def stockout_node(state: OrchestrationState) -> Dict[str, Any]:
    """
    Reads request + forecast from state. Returns only the key it produces: stockout_result.
    Forecast node always runs before stockout node (guaranteed by graph edges).
    """
    req = state["request"]
    trend = req.trend_multiplier if req.trend_multiplier is not None else 1.0

    forecast = state["forecast"]
    daily_forecast = forecast["daily_forecast_value"] if forecast else 0.0

    if daily_forecast <= 0:
        daily_forecast = sum(req.last_30_days_demand) / len(req.last_30_days_demand) * trend

    stockout_req = StockoutRequest(
        current_stock=req.current_stock,
        incoming_supply=req.incoming_supply,
        daily_forecast_value=daily_forecast
    )
    result = calculate_stockout(stockout_req)

    return {"stockout_result": result.dict()}


def optimization_node(state: OrchestrationState) -> Dict[str, Any]:
    """
    Reads request + supplier_risk + stockout_result from state.
    Returns only the key it produces: optimization_result.
    Risk and stockout nodes always run before this node (guaranteed by graph edges).
    """
    req = state["request"]
    supplier_risk = state["supplier_risk"]

    stockout = state["stockout_result"]
    stockout_risk = stockout["stockout_risk"] if stockout else "LOW"

    opt_req = OptimizationRequest(
        primary_supplier_risk=supplier_risk,
        alternate_supplier_risk=req.alternate_supplier_risk,
        cost_primary=req.cost_primary,
        cost_alternate=req.cost_alternate,
        stockout_risk=stockout_risk
    )
    result = evaluate_supplier_switch(opt_req)

    return {"optimization_result": result.dict()}
