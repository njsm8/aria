"use client";

import { useAnalyze } from "@/hooks/useAnalyze";
import DashboardTemplate from "@/components/templates/DashboardTemplate";
import RiskCard from "@/components/organisms/RiskCard";
import StockoutCard from "@/components/organisms/StockoutCard";
import ForecastChart from "@/components/organisms/ForecastChart";
import InventoryStatus from "@/components/organisms/InventoryStatus";
import OptimizationPanel from "@/components/organisms/OptimizationPanel";
import ScenarioSimulator from "@/components/organisms/ScenarioSimulator";
import ExplanationPanel from "@/components/organisms/ExplanationPanel";
import { AnalyzePayload, ApiError, ScenarioOverride } from "@/services/api";

// ── Default payload ───────────────────────────────────────────────────────────
// Representative values for a frozen food supply chain scenario.
// Swap with real inputs once user data layer is wired up.

const DEFAULT_PAYLOAD: AnalyzePayload = {
    last_30_days_demand: [400, 420, 450, 500, 550, 510, 490, 480, 470, 460,
        430, 440, 460, 480, 500, 520, 510, 490, 470, 460,
        440, 430, 450, 470, 490, 500, 520, 510, 500, 490],
    on_time_rate: 0.85,
    weather_severity: 0.4,
    news_sentiment_negative: 0.2,
    port_congestion_index: 0.3,
    quantity: 5000,
    expiry_days_remaining: 10,
    storage_cost_per_day: 3,
    current_stock: 2000,
    incoming_supply: 500,
    alternate_supplier_risk: 0.35,
    cost_primary: 180,
    cost_alternate: 200,
};

// ── Skeleton ──────────────────────────────────────────────────────────────────

function CardSkeleton() {
    return (
        <div className="h-52 animate-pulse rounded-2xl border border-neutral-800 bg-neutral-900" />
    );
}

// ── Error banner ──────────────────────────────────────────────────────────────

function ErrorBanner({ error }: { error: ApiError | Error }) {
    const code = error instanceof ApiError ? error.errorCode : "CLIENT_ERROR";
    return (
        <div className="sm:col-span-2 xl:col-span-3 2xl:col-span-4 rounded-2xl border border-red-800/50 bg-red-950/30 px-6 py-5">
            <p className="text-sm font-semibold text-red-400 uppercase tracking-widest mb-1">
                {code}
            </p>
            <p className="text-sm text-red-300/80">{error.message}</p>
        </div>
    );
}

// ── Dashboard client component ────────────────────────────────────────────────

export default function DashboardClient() {
    const { data, loading, error, runAnalysis } = useAnalyze(DEFAULT_PAYLOAD);

    const headerActions = (
        <>
            <ScenarioSimulator
                loading={loading}
                onRunScenario={(scenario: ScenarioOverride) =>
                    runAnalysis({ scenario })
                }
            />
            <button
                onClick={() => runAnalysis()}
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-lg border border-neutral-700 bg-neutral-800 px-4 py-2 text-sm font-medium text-neutral-200 transition-colors hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
                {loading ? (
                    <>
                        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-neutral-500 border-t-indigo-400" />
                        Analyzing…
                    </>
                ) : (
                    <>
                        <span className="h-2 w-2 rounded-full bg-indigo-400" />
                        Refresh
                    </>
                )}
            </button>
        </>
    );

    return (
        <DashboardTemplate
            title="Supply Chain Overview"
            subtitle="Real-time deterministic analysis powered by SMART-SCM"
            headerActions={headerActions}
        >
            {/* ── Error state ─────────────────────────────────────────────── */}
            {error && <ErrorBanner error={error as ApiError | Error} />}

            {/* ── Loading skeletons ────────────────────────────────────────── */}
            {loading && !data && (
                <>
                    <CardSkeleton />
                    <CardSkeleton />
                    <CardSkeleton />
                    <CardSkeleton />
                    <CardSkeleton />
                </>
            )}

            {/* ── Data cards ───────────────────────────────────────────────── */}
            {data && (
                <>
                    <RiskCard riskScore={data.risk_result.supplier_risk} />
                    <StockoutCard
                        daysUntilStockout={data.stockout_result.days_until_stockout}
                    />
                    <ForecastChart
                        forecast={data.forecast_result.next_7_days_forecast}
                    />
                    <InventoryStatus
                        expiryDays={data.inventory_result.effective_spoilage_risk !== undefined
                            ? DEFAULT_PAYLOAD.expiry_days_remaining
                            : DEFAULT_PAYLOAD.expiry_days_remaining}
                        spoilageRisk={data.inventory_result.spoilage_risk}
                        status={data.inventory_result.status}
                    />
                    <OptimizationPanel
                        recommendSwitch={data.optimization_result.recommend_switch}
                        reasoning={data.optimization_result.reasoning}
                    />
                    <ExplanationPanel explanation={data.explanation} />
                </>
            )}
        </DashboardTemplate>
    );
}
