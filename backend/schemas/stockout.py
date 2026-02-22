from pydantic import BaseModel, Field
from typing import Optional

class StockoutRequest(BaseModel):
    current_stock: float = Field(..., ge=0.0, description="Current stock available.")
    incoming_supply: float = Field(..., ge=0.0, description="Incoming supply expected.")
    daily_forecast_value: float = Field(..., ge=0.0, description="Forecasted daily demand value.")

class StockoutResponse(BaseModel):
    days_until_stockout: Optional[float] = Field(None, description="Number of days until stock is depleted. None if daily forecast is zero.")
    stockout_risk: str = Field(..., description="Risk assessment: HIGH or LOW.")
