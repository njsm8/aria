/**
 * mockData.ts
 *
 * Rich multi-product frozen food catalogue with raw materials and regional suppliers.
 */

import type { AnalyzePayload } from "@/services/api";

export interface Product {
    sku: string;
    // ... (rest of the interfaces)
    name: string;
    stock: number;
    expiryDays: number;
    status: "Good" | "Warning" | "Critical";
    category: "Finished" | "Raw";
    origin?: string;
    dailyDemand?: number; // Estimated units sold per day
}

export interface Supplier {
    id: string;
    name: string;
    region: string;
    country: string;
    flag: string;
    temp: string;
    weather: string;
    reliability: number;
    riskScore: number;
}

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

// ── Models ───────────────────────────────────────────────────────────────────

export const PRODUCTS: Product[] = [
    { sku: "FF-001", name: "Crispy Chicken Nuggets 1kg", stock: 3200, expiryDays: 18, status: "Good", category: "Finished", dailyDemand: 150 },
    { sku: "FF-002", name: "Margherita Frozen Pizza 500g", stock: 840, expiryDays: 6, status: "Warning", category: "Finished", dailyDemand: 120 },
    { sku: "FF-003", name: "Golden Shoestring Fries 2kg", stock: 5100, expiryDays: 22, status: "Good", category: "Finished", dailyDemand: 200 },
    { sku: "FF-004", name: "Beef & Bean Burritos 400g", stock: 390, expiryDays: 4, status: "Critical", category: "Finished", dailyDemand: 110 },
    { sku: "FF-005", name: "Battered Fish Sticks 800g", stock: 1750, expiryDays: 12, status: "Good", category: "Finished", dailyDemand: 80 },
];

export const RAW_MATERIALS: Product[] = [
    { sku: "RM-1", name: "Processed Chicken Breast", stock: 1200, expiryDays: 8, status: "Warning", category: "Raw", origin: "India" },
    { sku: "RM-2", name: "Premium Ground Beef", stock: 450, expiryDays: 3, status: "Critical", category: "Raw", origin: "Netherlands" },
    { sku: "RM-3", name: "Frozen Fish Fillets", stock: 800, expiryDays: 15, status: "Good", category: "Raw", origin: "Germany" },
    { sku: "RM-4", name: "Bulk Mozzarella Cheese", stock: 300, expiryDays: 10, status: "Warning", category: "Raw", origin: "Local" },
    { sku: "RM-5", name: "Bulk Potato Stock", stock: 4000, expiryDays: 30, status: "Good", category: "Raw", origin: "Local" },
];

export const SUPPLIERS: Supplier[] = [
    { id: "SUP-A", name: "FrozenFresh Ltd", region: "Pune", country: "India", flag: "🇮🇳", temp: "-18°C", weather: "☀️ Clear", reliability: 88, riskScore: 0.12 },
    { id: "SUP-B", name: "ArcticSupply Co", region: "Rotterdam", country: "Netherlands", flag: "🇳🇱", temp: "-20°C", weather: "🌧️ Heavy Rain", reliability: 72, riskScore: 0.28 },
    { id: "SUP-C", name: "PolarChain GmbH", region: "Hamburg", country: "Germany", flag: "🇩🇪", temp: "-22°C", weather: "❄️ Snow", reliability: 65, riskScore: 0.35 },
];
