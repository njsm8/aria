from pydantic import BaseModel, Field

class RiskCalculationRequest(BaseModel):
    on_time_rate: float = Field(..., ge=0.0, le=1.0, description="Supplier on-time delivery rate (0.0 to 1.0)")
    weather_severity: float = Field(..., ge=0.0, le=1.0, description="Severity of weather conditions (0.0 to 1.0)")
    news_sentiment_negative: float = Field(..., ge=0.0, le=1.0, description="Negative sentiment score from news (0.0 to 1.0)")
    port_congestion_index: float = Field(..., ge=0.0, le=1.0, description="Index of port congestion (0.0 to 1.0)")

class RiskCalculationResponse(BaseModel):
    risk_score: float = Field(..., description="Calculated overall risk score")
