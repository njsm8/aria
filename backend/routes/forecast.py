from fastapi import APIRouter
from schemas.forecast import ForecastRequest
from services.forecast_service import calculate_forecast
from core.responses import success_response

router = APIRouter(prefix="/forecast", tags=["Forecast"])

@router.post("")
def generate_forecast(request: ForecastRequest):
    forecast_result = calculate_forecast(request)
    return success_response(forecast_result.model_dump())
