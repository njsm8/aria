from fastapi import APIRouter
from core.responses import success_response
from core.logger import setup_logger
from llm.provider import get_llm_provider
from pydantic import BaseModel, Field
from typing import List
from datetime import datetime

logger = setup_logger("trends_route")
router = APIRouter(prefix="/trends", tags=["Trends"])
llm = get_llm_provider()


class TrendItem(BaseModel):
    headline: str
    summary: str
    impact: str = Field(description="Must be exactly HIGH, MEDIUM, or LOW")
    category: str


class TrendsResponse(BaseModel):
    trends: List[TrendItem]


SYSTEM_PROMPT = """
You are a supply chain analyst for a frozen food manufacturer. 
Generate exactly 4 realistic, current market signals/trends affecting the supply chain TODAY.
Context date: {date}
Products: Frozen Chicken, Beef, Fish, Pizza, Fries.
Raw material origins: India, Netherlands, Germany, Local.

Include at least one trend about:
1. Weather disrupting logistics (e.g. storms in Europe)
2. Raw material supply shock (e.g. bird flu, crop failure, livestock disease)
3. Regional event or festival causing demand spikes/drops (e.g. Diwali dropping meat demand)
4. Cold chain logistics (e.g. spiraling energy costs or port congestion)

Return a strict JSON object with a single "trends" list containing 4 objects:
[{"headline": "", "summary": "", "impact": "HIGH|MEDIUM|LOW", "category": ""}]
"""

FALLBACK_TRENDS = {
    "trends": [
        {
            "headline": "Bird Flu Outbreak in Maharashtra",
            "summary": "Avian influenza reported near Pune affecting chicken supply and driving up alternative meat demand.",
            "impact": "HIGH",
            "category": "Raw Materials",
        },
        {
            "headline": "Winter Storms in Northern Europe",
            "summary": "Heavy snowfall in Hamburg and Rotterdam delaying port operations by 48-72 hours.",
            "impact": "HIGH",
            "category": "Logistics",
        },
        {
            "headline": "Upcoming Navratri Festival",
            "summary": "Expected 40% drop in meat consumption over the next 9 days in key Indian markets. Shift focus to vegetarian SKUs.",
            "impact": "MEDIUM",
            "category": "Demand",
        },
        {
            "headline": "Cold Storage Energy Surge",
            "summary": "Local grid tariffs increasing cold-chain holding costs by 15% this quarter.",
            "impact": "LOW",
            "category": "Costs",
        },
    ]
}


@router.post("", response_model=dict)
def generate_market_trends():
    """Generates LLM market trends for frozen foods, falling back if offline."""
    prompt = SYSTEM_PROMPT.format(date=datetime.now().strftime("%B %d, %Y"))

    try:
        data = llm.generate_structured(prompt, "Generate 4 supply chain trends", TrendsResponse)
        # Ensure we always return dict, whether LLM returns dict or BaseModel instance
        if hasattr(data, 'model_dump'):
            return success_response(data.model_dump())
        return success_response(data)
    except Exception as e:
        logger.warning(f"Trends LLM failed, using fallback: {e}")
        return success_response(FALLBACK_TRENDS)
