from typing import Dict, Any
from core.logger import setup_logger
from llm.provider import get_llm_provider, BaseLLMProvider

logger = setup_logger("explanation_agent")


def _build_prompt(context: Dict[str, Any]) -> str:
    """
    Constructs a structured, business-focused prompt from the analyze output.
    Each section is labelled clearly so the LLM can reason over it correctly.
    No numeric computation happens here — values are passed through as-is.
    """
    risk = context.get("risk_result", {})
    forecast = context.get("forecast_result", {})
    inventory = context.get("inventory_result", {})
    stockout = context.get("stockout_result", {})
    optimization = context.get("optimization_result", {})

    prompt = (
        "You are a supply chain analyst. Based on the following deterministic analysis results, "
        "write a concise, business-focused explanation (4-6 sentences). "
        "Do not restate every number. Focus on what the results mean operationally and what actions should be considered.\n\n"

        f"SUPPLIER RISK:\n"
        f"  - Risk Score: {risk.get('supplier_risk', 'N/A')} (scale 0-1, higher is riskier)\n\n"

        f"DEMAND FORECAST:\n"
        f"  - Daily Forecast: {forecast.get('daily_forecast_value', 'N/A')} units\n"
        f"  - Confidence: {forecast.get('confidence_level', 'N/A')}\n\n"

        f"INVENTORY STATUS:\n"
        f"  - Status: {inventory.get('status', 'N/A')} (SAFE / WARNING / CRITICAL)\n"
        f"  - Spoilage Risk: {inventory.get('spoilage_risk', 'N/A')}\n"
        f"  - Estimated Storage Cost: {inventory.get('estimated_storage_cost', 'N/A')}\n\n"

        f"STOCKOUT RISK:\n"
        f"  - Days Until Stockout: {stockout.get('days_until_stockout', 'N/A')}\n"
        f"  - Risk Level: {stockout.get('stockout_risk', 'N/A')}\n\n"

        f"SUPPLIER SWITCH RECOMMENDATION:\n"
        f"  - Recommend Switch: {optimization.get('recommend_switch', 'N/A')}\n"
        f"  - Reasoning: {optimization.get('reasoning', 'N/A')}\n\n"

        "Business Explanation:"
    )
    return prompt


def _build_fallback(context: Dict[str, Any]) -> str:
    """
    Returns a deterministic, structured fallback explanation when LLM is unavailable.
    Reads directly from pre-computed values — no computation performed.
    """
    risk = context.get("risk_result", {})
    inventory = context.get("inventory_result", {})
    stockout = context.get("stockout_result", {})
    optimization = context.get("optimization_result", {})

    risk_score = risk.get("supplier_risk", "N/A")
    inv_status = inventory.get("status", "N/A")
    stockout_days = stockout.get("days_until_stockout", "N/A")
    recommend_switch = optimization.get("recommend_switch", False)
    switch_text = "A supplier switch is recommended." if recommend_switch else "No supplier switch is recommended."

    return (
        f"Supplier risk score is {risk_score}. "
        f"Inventory status is {inv_status}. "
        f"Stock is estimated to last {stockout_days} days at current demand. "
        f"{switch_text}"
    )


class ExplanationAgent:
    """
    Generates a human-readable business explanation from pre-computed analysis output.

    STRICT CONSTRAINTS:
    - Must never recompute or modify any numeric value.
    - Must call only llm/provider.py for LLM access.
    - Must return a fallback string if LLM is unavailable — must not raise.
    """

    def __init__(self, provider: BaseLLMProvider = None):
        # Allow injection for testing; otherwise resolve from environment config
        self.llm = provider if provider is not None else get_llm_provider()

    def generate_explanation(self, context: Dict[str, Any]) -> str:
        """
        Accepts the structured analyze output dict and returns a business explanation.

        Args:
            context: Dict containing risk_result, forecast_result, inventory_result,
                     stockout_result, optimization_result.

        Returns:
            LLM-generated explanation string, or structured fallback if LLM fails.
        """
        if not context:
            logger.warning("ExplanationAgent received empty context — returning fallback.")
            return "Fallback: No analysis context provided."

        try:
            prompt = _build_prompt(context)
            logger.info("Sending structured prompt to LLM provider.")
            explanation = self.llm.explain_decision({"prompt": prompt})

            if not explanation or explanation.startswith("Fallback:"):
                logger.warning("LLM returned empty or fallback response — using deterministic fallback.")
                return _build_fallback(context)

            return explanation

        except Exception as e:
            logger.error(f"ExplanationAgent LLM failure: {e}")
            return _build_fallback(context)
