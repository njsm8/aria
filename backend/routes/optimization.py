from fastapi import APIRouter
from schemas.optimization import OptimizationRequest
from services.optimization_service import evaluate_supplier_switch
from core.responses import success_response

router = APIRouter(prefix="/optimization", tags=["Optimization"])

@router.post("/evaluate")
def evaluate_optimization(request: OptimizationRequest):
    result = evaluate_supplier_switch(request)
    return success_response(result.model_dump())
