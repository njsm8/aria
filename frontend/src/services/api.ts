const BASE_URL =
    process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

// ── Request Types ─────────────────────────────────────────────────────────────
export * from "./api.types";

export interface ScenarioOverride {
    trend_multiplier?: number;
    weather_severity_override?: number;
    cold_chain_multiplier?: number;
}

export interface AnalyzePayload {
    // Demand
    last_30_days_demand: number[];

    // Risk
    on_time_rate: number;
    weather_severity: number;
    news_sentiment_negative: number;
    port_congestion_index: number;

    // Inventory
    quantity: number;
    expiry_days_remaining: number;
    storage_cost_per_day: number;

    // Stockout
    current_stock: number;
    incoming_supply: number;

    // Optimization
    alternate_supplier_risk: number;
    cost_primary: number;
    cost_alternate: number;

    // Optional scenario overrides
    scenario?: ScenarioOverride;
}

// ── Response Types ────────────────────────────────────────────────────────────

export interface RiskResult {
    supplier_risk: number;
}

export interface ForecastResult {
    daily_forecast_value: number;
    next_7_days_forecast: number[];
    confidence_level: string;
}

export interface InventoryResult {
    status: "SAFE" | "WARNING" | "CRITICAL";
    spoilage_risk: number;
    effective_spoilage_risk: number;
    estimated_storage_cost: number;
}

export interface StockoutResult {
    days_until_stockout: number | null;
    stockout_risk: "HIGH" | "LOW";
}

export interface OptimizationResult {
    recommend_switch: boolean;
    reasoning: string;
}

export interface AnalyzeData {
    risk_result: RiskResult;
    forecast_result: ForecastResult;
    inventory_result: InventoryResult;
    stockout_result: StockoutResult;
    optimization_result: OptimizationResult;
    explanation: string;
}

export interface ApiMeta {
    timestamp: string;
    version: string;
}

export interface ApiSuccessResponse<T> {
    status: "success";
    data: T;
    meta: ApiMeta;
}

// ── Error ─────────────────────────────────────────────────────────────────────

export class ApiError extends Error {
    constructor(
        public readonly statusCode: number,
        public readonly errorCode: string,
        message: string
    ) {
        super(message);
        this.name = "ApiError";
    }
}

// ── Core fetch wrapper ────────────────────────────────────────────────────────

async function post<TBody, TResponse>(
    path: string,
    body: TBody
): Promise<ApiSuccessResponse<TResponse>> {
    let response: Response;

    try {
        response = await fetch(`${BASE_URL}${path}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });
    } catch (networkError) {
        throw new ApiError(0, "NETWORK_ERROR", `Network request failed: ${networkError}`);
    }

    let json: unknown;
    try {
        json = await response.json();
    } catch {
        throw new ApiError(
            response.status,
            "PARSE_ERROR",
            `Failed to parse response from ${path}`
        );
    }

    // Backend always returns { status, data|error_code, details }
    const payload = json as Record<string, unknown>;

    if (!response.ok || payload["status"] !== "success") {
        throw new ApiError(
            response.status,
            (payload["error_code"] as string) ?? "UNKNOWN_ERROR",
            (payload["details"] as string) ?? response.statusText
        );
    }

    return payload as unknown as ApiSuccessResponse<TResponse>;
}

// ── Public API ────────────────────────────────────────────────────────────────

/**
 * POST /api/v1/analyze
 *
 * Runs the full deterministic supply chain analysis pipeline.
 * Returns structured results for risk, forecast, inventory, stockout, and optimization.
 * Throws ApiError on any failure — network, HTTP error, or non-success status.
 */
export async function runAnalysis(
    payload: AnalyzePayload
): Promise<AnalyzeData> {
    const response = await post<AnalyzePayload, AnalyzeData>(
        "/api/v1/analyze",
        payload
    );
    return response.data;
}

export async function fetchTrends() {
    const response = await post<Record<string, never>, import("./api.types").ExpectedTrendsData>(
        "/api/v1/trends",
        {}
    );
    return response.data;
}

export async function fetchInsights(payload: any) {
    const response = await post<any, import("./api.types").ExpectedInsightsData>(
        "/api/v1/insights",
        payload
    );
    return response.data;
}
