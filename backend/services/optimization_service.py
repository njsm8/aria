from schemas.optimization import OptimizationRequest, OptimizationResponse

def evaluate_supplier_switch(data: OptimizationRequest) -> OptimizationResponse:
    """
    Deterministic rule engine calculating if a supplier switch is viable.
    Cost boundary is defined strictly as an increase <= 15% of the primary cost.
    """
    risk_condition_primary = data.primary_supplier_risk > 0.6
    risk_condition_alternate = data.alternate_supplier_risk < data.primary_supplier_risk
    
    # 15% margin calculation
    max_acceptable_alternate_cost = data.cost_primary * 1.15
    cost_condition = data.cost_alternate <= max_acceptable_alternate_cost

    if risk_condition_primary and risk_condition_alternate and cost_condition:
        return OptimizationResponse(
            recommend_switch=True,
            reasoning=(
                f"Primary risk ({data.primary_supplier_risk}) exceeds 0.6 threshold. "
                f"Alternate risk ({data.alternate_supplier_risk}) is lower. "
                f"Alternate cost ({data.cost_alternate}) is within 15% margin of primary cost ({data.cost_primary})."
            )
        )
    else:
        # Evaluate exact failure reasoning
        reasons = []
        if not risk_condition_primary:
            reasons.append(f"Primary risk ({data.primary_supplier_risk}) is acceptable (<= 0.6).")
        if not risk_condition_alternate:
            reasons.append(f"Alternate risk ({data.alternate_supplier_risk}) is not lower than primary risk ({data.primary_supplier_risk}).")
        if not cost_condition:
            reasons.append(f"Alternate cost ({data.cost_alternate}) exceeds 15% threshold of primary cost ({data.cost_primary}).")
            
        return OptimizationResponse(
            recommend_switch=False,
            reasoning=" Switch rejected. " + " ".join(reasons)
        )
