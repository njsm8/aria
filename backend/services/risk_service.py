from schemas.risk import RiskCalculationRequest

def calculate_risk_score(data: RiskCalculationRequest) -> float:
    """
    Deterministic calculation for risk score based on the fixed formula:
    risk_score = 0.4 * (1 - on_time_rate) 
                 + 0.2 * weather_severity 
                 + 0.2 * news_sentiment_negative 
                 + 0.2 * port_congestion_index
    """
    score = (
        0.4 * (1.0 - data.on_time_rate) +
        0.2 * data.weather_severity +
        0.2 * data.news_sentiment_negative +
        0.2 * data.port_congestion_index
    )
    return round(score, 4)
