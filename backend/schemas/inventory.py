from pydantic import BaseModel, Field

class InventoryAnalysisRequest(BaseModel):
    quantity: float = Field(..., ge=0.0, description="Total quantity of frozen food items.")
    expiry_days_remaining: int = Field(..., description="Days remaining until the food expires. Can be negative if already expired.")
    storage_cost_per_day: float = Field(..., ge=0.0, description="Cost to store one unit of quantity for one day.")
    cold_chain_risk_multiplier: float = Field(1.0, ge=0.0, description="Multiplier for cold chain failure risks. Default is 1.0.")

class InventoryAnalysisResponse(BaseModel):
    status: str = Field(..., description="Classification: CRITICAL, WARNING, or SAFE.")
    spoilage_risk: float = Field(..., description="Calculated base spoilage risk.")
    effective_spoilage_risk: float = Field(..., description="Spoilage risk multiplied by cold chain factors.")
    estimated_storage_cost: float = Field(..., description="Estimated cost of storing the quantity until expiry.")
