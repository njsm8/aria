from schemas.inventory import InventoryAnalysisRequest, InventoryAnalysisResponse

def analyze_inventory_risk(data: InventoryAnalysisRequest) -> InventoryAnalysisResponse:
    """
    Deterministic inventory analysis logic for frozen food manufacturer.
    Calculates spoilage risk and storage costs dynamically based on expiry.
    """
    
    # Safely handle mathematical division for expired items
    if data.expiry_days_remaining <= 0:
        spoilage_risk = 1.0
        storage_duration = 0
    else:
        spoilage_risk = 1.0 / data.expiry_days_remaining
        storage_duration = data.expiry_days_remaining
        
    effective_spoilage_risk = round(spoilage_risk * data.cold_chain_risk_multiplier, 4)
    spoilage_risk = round(spoilage_risk, 4)
    
    # Classification logic
    if data.expiry_days_remaining < 7:
        status = "CRITICAL"
    elif data.expiry_days_remaining < 14:
        status = "WARNING"
    else:
        status = "SAFE"
        
    estimated_storage_cost = round(data.quantity * data.storage_cost_per_day * storage_duration, 4)

    return InventoryAnalysisResponse(
        status=status,
        spoilage_risk=spoilage_risk,
        effective_spoilage_risk=effective_spoilage_risk,
        estimated_storage_cost=estimated_storage_cost
    )
