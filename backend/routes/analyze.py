from fastapi import APIRouter
from core.responses import success_response
from core.logger import setup_logger

from schemas.analyze import AnalyzeRequest, AnalyzeResponse
from agents.graph import smart_scm_graph
from agents.explanation import ExplanationAgent

logger = setup_logger("analyze_route")
router = APIRouter(prefix="/analyze", tags=["Analyze"])

# Instantiated once at module load — ExplanationAgent resolves the LLM provider internally
_explanation_agent = ExplanationAgent()


def _apply_scenario_overrides(request: AnalyzeRequest) -> AnalyzeRequest:
    """
    If a scenario object is present, apply its values onto the resolved override
    fields before passing the request to the graph. Returns a new request copy.
    No mutation of the original request occurs.
    """
    scenario = request.scenario
    if scenario is None:
        return request

    overrides = {}

    if scenario.trend_multiplier is not None:
        overrides["trend_multiplier"] = scenario.trend_multiplier

    if scenario.weather_severity_override is not None:
        overrides["weather_severity_override"] = scenario.weather_severity_override

    if scenario.cold_chain_multiplier is not None:
        overrides["cold_chain_multiplier"] = scenario.cold_chain_multiplier

    if not overrides:
        return request

    logger.info(f"Applying scenario overrides: {overrides}")
    return request.model_copy(update=overrides)


@router.post("", response_model=dict)
def run_analysis_scenario(request: AnalyzeRequest):
    """
    Executes LangGraph deterministic computations.
    If a scenario object is provided, its values override the corresponding
    base fields before graph execution.
    ExplanationAgent generates a business summary from results via LLM (with fallback).
    """
    logger.info("Triggering LangGraph execution...")

    resolved_request = _apply_scenario_overrides(request)

    initial_state = {
        "request": resolved_request,
        "supplier_risk": None,
        "forecast": None,
        "inventory_analysis": None,
        "stockout_result": None,
        "optimization_result": None,
        "alerts": []
    }

    final_state = smart_scm_graph.invoke(initial_state)

    risk_dict = {"supplier_risk": final_state.get("supplier_risk", 0.0)}
    forecast_dict = final_state.get("forecast") or {}
    inventory_dict = final_state.get("inventory_analysis") or {}
    stockout_dict = final_state.get("stockout_result") or {}
    opt_dict = final_state.get("optimization_result") or {}

    # Generate business explanation (LLM with deterministic fallback — never raises)
    explanation = _explanation_agent.generate_explanation({
        "risk_result": risk_dict,
        "forecast_result": forecast_dict,
        "inventory_result": inventory_dict,
        "stockout_result": stockout_dict,
        "optimization_result": opt_dict,
    })

    response_data = AnalyzeResponse(
        risk_result=risk_dict,
        forecast_result=forecast_dict,
        inventory_result=inventory_dict,
        stockout_result=stockout_dict,
        optimization_result=opt_dict,
        explanation=explanation
    )

    return success_response(response_data.model_dump())
