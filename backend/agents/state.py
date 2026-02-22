from typing import TypedDict, Optional, List, Any
from schemas.analyze import AnalyzeRequest

class OrchestrationState(TypedDict):
    request: AnalyzeRequest
    supplier_risk: Optional[float]
    forecast: Optional[Any]
    inventory_analysis: Optional[Any]
    stockout_result: Optional[Any]
    optimization_result: Optional[Any]
    alerts: Optional[List[str]]
