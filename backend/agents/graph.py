from langgraph.graph import StateGraph, START, END
from agents.state import OrchestrationState
from agents.nodes import risk_node, forecast_node, inventory_node, stockout_node, optimization_node

def build_graph():
    workflow = StateGraph(OrchestrationState)

    # Node names are distinct from state keys to avoid LangGraph namespace collision
    workflow.add_node("node_risk", risk_node)
    workflow.add_node("node_forecast", forecast_node)
    workflow.add_node("node_inventory", inventory_node)
    workflow.add_node("node_stockout", stockout_node)
    workflow.add_node("node_optimization", optimization_node)

    workflow.add_edge(START, "node_risk")
    workflow.add_edge("node_risk", "node_forecast")
    workflow.add_edge("node_forecast", "node_inventory")
    workflow.add_edge("node_inventory", "node_stockout")
    workflow.add_edge("node_stockout", "node_optimization")
    workflow.add_edge("node_optimization", END)

    return workflow.compile()

smart_scm_graph = build_graph()
