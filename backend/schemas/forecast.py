from pydantic import BaseModel, Field
from typing import List

class ForecastRequest(BaseModel):
    last_30_days_demand: List[float] = Field(
        ..., 
        min_length=1, 
        description="List of daily demand values for the last 30 days. Must contain at least one value."
    )
    trend_multiplier: float = Field(
        1.0, 
        ge=0.0, 
        description="Multiplier indicating the trend. Default is 1.0."
    )

class ForecastResponse(BaseModel):
    daily_forecast_value: float = Field(..., description="The calculated deterministic daily forecast value.")
    next_7_days_forecast: List[float] = Field(..., description="Forecasted values for the next 7 days.")
    confidence_level: str = Field(..., description="Confidence level of the forecast.")
