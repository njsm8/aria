from schemas.stockout import StockoutRequest, StockoutResponse

def calculate_stockout(data: StockoutRequest) -> StockoutResponse:
    """
    Deterministic stockout logic calculating exact days until depletion.
    """
    total_available = data.current_stock + data.incoming_supply
    
    # Mathematical edge case protection for division by zero
    if data.daily_forecast_value <= 0:
        days_until_stockout = None
        stockout_risk = "LOW"
    else:
        days_until_stockout = round(total_available / data.daily_forecast_value, 4)
        if data.daily_forecast_value > total_available:
            stockout_risk = "HIGH"
        else:
            stockout_risk = "LOW"
            
    return StockoutResponse(
        days_until_stockout=days_until_stockout,
        stockout_risk=stockout_risk
    )
