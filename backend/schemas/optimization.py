from pydantic import BaseModel, Field

class OptimizationRequest(BaseModel):
    primary_supplier_risk: float = Field(..., ge=0.0, le=1.0, description="Risk score of the primary supplier (0-1).")
    alternate_supplier_risk: float = Field(..., ge=0.0, le=1.0, description="Risk score of the alternate supplier (0-1).")
    cost_primary: float = Field(..., ge=0.0, description="Total cost of fulfillment via primary supplier.")
    cost_alternate: float = Field(..., ge=0.0, description="Total cost of fulfillment via alternate supplier.")
    stockout_risk: str = Field(..., description="Current stockout risk level (e.g., HIGH, LOW).")

class OptimizationResponse(BaseModel):
    recommend_switch: bool = Field(..., description="Boolean indicating if switching to the alternate supplier is recommended.")
    reasoning: str = Field(..., description="Deterministic reasoning detailing why the recommendation was made.")
