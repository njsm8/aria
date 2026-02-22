from fastapi import APIRouter
from schemas.risk import RiskCalculationRequest
from services.risk_service import calculate_risk_score
from core.responses import success_response

router = APIRouter(prefix="/risk", tags=["Risk"])

@router.post("/calculate")
def calculate_risk(request: RiskCalculationRequest):
    score = calculate_risk_score(request)
    return success_response({"risk_score": score})
