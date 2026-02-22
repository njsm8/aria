from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any


class ScenarioOverride(BaseModel):
    """
    Optional scenario overrides applied before graph execution.
    Provided values replace their corresponding base request fields.
    """
    trend_multiplier: Optional[float] = Field(None, ge=0.0, description="Override demand trend multiplier.")
    weather_severity_override: Optional[float] = Field(None, ge=0.0, le=1.0, description="Override weather severity for risk calculation.")
    cold_chain_multiplier: Optional[float] = Field(None, ge=0.0, description="Override cold chain risk multiplier for inventory.")


class AnalyzeRequest(BaseModel):
    # Forecast inputs
    last_30_days_demand: List[float] = Field(..., min_length=1)

    # Risk inputs
    on_time_rate: float = Field(..., ge=0.0, le=1.0)
    weather_severity: float = Field(..., ge=0.0, le=1.0)
    news_sentiment_negative: float = Field(..., ge=0.0, le=1.0)
    port_congestion_index: float = Field(..., ge=0.0, le=1.0)

    # Inventory inputs
    quantity: float = Field(..., ge=0.0)
    expiry_days_remaining: int
    storage_cost_per_day: float = Field(..., ge=0.0)

    # Stockout inputs
    current_stock: float = Field(..., ge=0.0)
    incoming_supply: float = Field(..., ge=0.0)

    # Optimization inputs
    alternate_supplier_risk: float = Field(..., ge=0.0, le=1.0)
    cost_primary: float = Field(..., ge=0.0)
    cost_alternate: float = Field(..., ge=0.0)

    # Resolved override fields (used directly by graph nodes)
    # Populated by route from scenario object before graph invocation.
    trend_multiplier: Optional[float] = Field(None, ge=0.0)
    weather_severity_override: Optional[float] = Field(None, ge=0.0, le=1.0)
    cold_chain_multiplier: Optional[float] = Field(None, ge=0.0)

    # Nested scenario input — applied by route before graph execution
    scenario: Optional[ScenarioOverride] = Field(None, description="Optional scenario overrides applied before graph execution.")


class AnalyzeResponse(BaseModel):
    risk_result: Dict[str, Any] = Field(...)
    forecast_result: Dict[str, Any] = Field(...)
    inventory_result: Dict[str, Any] = Field(...)
    stockout_result: Dict[str, Any] = Field(...)
    optimization_result: Dict[str, Any] = Field(...)
    explanation: str = Field(default="")
