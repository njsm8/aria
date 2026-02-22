from fastapi import APIRouter
from schemas.inventory import InventoryAnalysisRequest
from services.inventory_service import analyze_inventory_risk
from core.responses import success_response

router = APIRouter(prefix="/inventory", tags=["Inventory"])

@router.post("/analysis")
def generate_inventory_analysis(request: InventoryAnalysisRequest):
    analysis_result = analyze_inventory_risk(request)
    return success_response(analysis_result.model_dump())
