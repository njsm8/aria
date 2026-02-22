from schemas.forecast import ForecastRequest, ForecastResponse

def calculate_forecast(data: ForecastRequest) -> ForecastResponse:
    """
    Deterministic forecast logic:
    forecast = mean(last_30_days_demand) * trend_multiplier
    """
    if not data.last_30_days_demand:
        raise ValueError("Demand list cannot be empty.")
        
    mean_demand = sum(data.last_30_days_demand) / len(data.last_30_days_demand)
    forecast_value = round(mean_demand * data.trend_multiplier, 4)
    
    # Generate the next 7 days forecast using the same calculated daily value
    next_7_days = [forecast_value] * 7
    
    return ForecastResponse(
        daily_forecast_value=forecast_value,
        next_7_days_forecast=next_7_days,
        confidence_level="medium"
    )
