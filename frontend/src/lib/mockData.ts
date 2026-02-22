/**
 * mockData.ts
 *
 * Realistic mock analysis responses for development and scaffolded pages.
 * All values reflect a perishable cold-chain distribution scenario.
 * Replace with real API calls via useAnalyze when backend is connected per page.
 */

import type { AnalyzeData, AnalyzePayload } from "@/services/api";

// ── Base payloads ─────────────────────────────────────────────────────────────

export const NORMAL_PAYLOAD: AnalyzePayload = {
    last_30_days_demand: [400, 420, 450, 500, 550, 510, 490, 480, 470, 460,
        430, 440, 460, 480, 500, 520, 510, 490, 470, 460,
        440, 430, 450, 470, 490, 500, 520, 510, 500, 490],
    on_time_rate: 0.88,
    weather_severity: 0.25,
    news_sentiment_negative: 0.15,
    port_congestion_index: 0.2,
    quantity: 5000,
    expiry_days_remaining: 18,
    storage_cost_per_day: 3,
    current_stock: 3500,
    incoming_supply: 1000,
    alternate_supplier_risk: 0.3,
    cost_primary: 180,
    cost_alternate: 195,
};

export const LOW_STOCK_PAYLOAD: AnalyzePayload = {
    ...NORMAL_PAYLOAD,
    current_stock: 350,
    incoming_supply: 100,
    expiry_days_remaining: 6,
    quantity: 350,
    on_time_rate: 0.72,
    weather_severity: 0.65,
    news_sentiment_negative: 0.5,
    port_congestion_index: 0.6,
};

export const HIGH_RISK_PAYLOAD: AnalyzePayload = {
    ...NORMAL_PAYLOAD,
    on_time_rate: 0.55,
    weather_severity: 0.8,
    news_sentiment_negative: 0.7,
    port_congestion_index: 0.75,
    current_stock: 1200,
    incoming_supply: 200,
    alternate_supplier_risk: 0.25,
    cost_primary: 180,
    cost_alternate: 160,
};

// ── Static mock responses ─────────────────────────────────────────────────────
// Used on pages that aren't yet connected to live API calls.

export const MOCK_NORMAL: AnalyzeData = {
    risk_result: { supplier_risk: 0.24 },
    forecast_result: {
        daily_forecast_value: 480,
        next_7_days_forecast: [478, 482, 491, 503, 512, 498, 487],
        confidence_level: "HIGH",
    },
    inventory_result: {
        status: "SAFE",
        spoilage_risk: 0.08,
        effective_spoilage_risk: 0.08,
        estimated_storage_cost: 54,
    },
    stockout_result: { days_until_stockout: 21.4, stockout_risk: "LOW" },
    optimization_result: {
        recommend_switch: false,
        reasoning:
            "Your current supplier is delivering reliably. No action needed — keep monitoring.",
    },
    explanation:
        "Everything looks good. Your supplier is dependable, stock levels are healthy, and we're not expecting any spoilage issues. Your orders should arrive on time and meet the next two weeks of demand comfortably.",
};

export const MOCK_LOW_STOCK: AnalyzeData = {
    risk_result: { supplier_risk: 0.68 },
    forecast_result: {
        daily_forecast_value: 475,
        next_7_days_forecast: [470, 476, 481, 488, 494, 480, 472],
        confidence_level: "MEDIUM",
    },
    inventory_result: {
        status: "WARNING",
        spoilage_risk: 0.38,
        effective_spoilage_risk: 0.38,
        estimated_storage_cost: 18,
    },
    stockout_result: { days_until_stockout: 4.2, stockout_risk: "HIGH" },
    optimization_result: {
        recommend_switch: true,
        reasoning:
            "Your main supplier is struggling with delays and weather disruptions. Switching to your backup supplier now will save money and avoid a stockout.",
    },
    explanation:
        "This situation needs your attention. Stock will run out in about 4 days and there's a growing chance products will spoil before they're sold. Your main supplier is having delivery problems, so we recommend contacting your backup supplier today.",
};

export const MOCK_HIGH_RISK: AnalyzeData = {
    risk_result: { supplier_risk: 0.77 },
    forecast_result: {
        daily_forecast_value: 490,
        next_7_days_forecast: [488, 492, 504, 515, 509, 497, 489],
        confidence_level: "MEDIUM",
    },
    inventory_result: {
        status: "CRITICAL",
        spoilage_risk: 0.62,
        effective_spoilage_risk: 0.62,
        estimated_storage_cost: 9,
    },
    stockout_result: { days_until_stockout: 2.8, stockout_risk: "HIGH" },
    optimization_result: {
        recommend_switch: true,
        reasoning:
            "Supplier reliability has dropped significantly due to port congestion and adverse weather. Backup supplier offers better pricing and lower risk.",
    },
    explanation:
        "Urgent action required. You're at risk of running out of stock within 3 days and a high proportion of current inventory may spoil. Switch to your backup supplier immediately and place an emergency order.",
};
