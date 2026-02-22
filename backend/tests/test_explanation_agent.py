import pytest
from unittest.mock import MagicMock
from agents.explanation import ExplanationAgent, _build_fallback, _build_prompt
from llm.provider import BaseLLMProvider

# ── Shared fixture ────────────────────────────────────────────────────────────

SAMPLE_CONTEXT = {
    "risk_result": {"supplier_risk": 0.62},
    "forecast_result": {
        "daily_forecast_value": 464.0,
        "next_7_days_forecast": [464.0] * 7,
        "confidence_level": "medium"
    },
    "inventory_result": {
        "status": "WARNING",
        "spoilage_risk": 0.1,
        "effective_spoilage_risk": 0.12,
        "estimated_storage_cost": 30000.0
    },
    "stockout_result": {
        "days_until_stockout": 3.23,
        "stockout_risk": "LOW"
    },
    "optimization_result": {
        "recommend_switch": True,
        "reasoning": "Primary risk (0.62) exceeds 0.6 threshold. Alternate risk is lower and cost is within 15%."
    }
}

# ── Helper: create a mock provider ───────────────────────────────────────────

def _make_mock_provider(return_value: str) -> BaseLLMProvider:
    mock = MagicMock(spec=BaseLLMProvider)
    mock.explain_decision.return_value = return_value
    return mock


# ── Tests ─────────────────────────────────────────────────────────────────────

def test_explanation_agent_calls_llm_provider():
    """ExplanationAgent.generate_explanation() must call explain_decision on the provider."""
    mock_provider = _make_mock_provider("The supplier risk is elevated. Recommend switching.")

    agent = ExplanationAgent(provider=mock_provider)
    result = agent.generate_explanation(SAMPLE_CONTEXT)

    mock_provider.explain_decision.assert_called_once()
    assert result == "The supplier risk is elevated. Recommend switching."


def test_explanation_agent_prompt_contains_key_fields():
    """The prompt built from context must reference all 5 result sections."""
    prompt = _build_prompt(SAMPLE_CONTEXT)

    assert "SUPPLIER RISK" in prompt
    assert "DEMAND FORECAST" in prompt
    assert "INVENTORY STATUS" in prompt
    assert "STOCKOUT RISK" in prompt
    assert "SUPPLIER SWITCH RECOMMENDATION" in prompt
    # Key values are passed through unchanged — no recomputation
    assert "0.62" in prompt
    assert "464.0" in prompt
    assert "WARNING" in prompt
    assert "3.23" in prompt


def test_explanation_agent_uses_fallback_when_llm_returns_empty():
    """If LLM returns empty string, deterministic fallback is returned — no crash."""
    mock_provider = _make_mock_provider("")

    agent = ExplanationAgent(provider=mock_provider)
    result = agent.generate_explanation(SAMPLE_CONTEXT)

    assert "supplier risk score is" in result.lower()
    assert "0.62" in result


def test_explanation_agent_uses_fallback_when_llm_returns_fallback_prefix():
    """If LLM returns a 'Fallback:' string, deterministic fallback is substituted."""
    mock_provider = _make_mock_provider("Fallback: LLM disabled or unreachable. Explanation unavailable.")

    agent = ExplanationAgent(provider=mock_provider)
    result = agent.generate_explanation(SAMPLE_CONTEXT)

    # Should return the deterministic fallback, not the LLM's fallback text
    assert "0.62" in result or "supplier risk" in result.lower()


def test_explanation_agent_uses_fallback_on_llm_exception():
    """If LLM provider raises an exception, fallback is returned — must not raise."""
    mock_provider = MagicMock(spec=BaseLLMProvider)
    mock_provider.explain_decision.side_effect = RuntimeError("Ollama connection refused")

    agent = ExplanationAgent(provider=mock_provider)
    result = agent.generate_explanation(SAMPLE_CONTEXT)

    assert isinstance(result, str)
    assert len(result) > 0


def test_explanation_agent_empty_context_returns_fallback():
    """Empty context dict must not raise — returns fallback immediately."""
    mock_provider = _make_mock_provider("Should not be called")

    agent = ExplanationAgent(provider=mock_provider)
    result = agent.generate_explanation({})

    assert "No analysis context provided" in result
    mock_provider.explain_decision.assert_not_called()


def test_fallback_builder_reads_values_without_recomputing():
    """_build_fallback must read values as-is from context — no arithmetic."""
    fallback = _build_fallback(SAMPLE_CONTEXT)

    assert "0.62" in fallback
    assert "WARNING" in fallback
    assert "3.23" in fallback
    assert "recommended" in fallback.lower()
