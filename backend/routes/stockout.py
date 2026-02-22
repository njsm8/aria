from fastapi import APIRouter
from schemas.stockout import StockoutRequest
from services.stockout_service import calculate_stockout
from core.responses import success_response

router = APIRouter(prefix="/stockout", tags=["Stockout"])

@router.post("")
def generate_stockout_analysis(request: StockoutRequest):
    result = calculate_stockout(request)
    return success_response(result.model_dump())
