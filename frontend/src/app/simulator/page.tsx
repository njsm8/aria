"use client";

import { useState } from "react";
import DashboardTemplate from "@/components/templates/DashboardTemplate";
import ScenarioSimulator from "@/components/organisms/ScenarioSimulator";
import RiskCard from "@/components/organisms/RiskCard";
import ForecastChart from "@/components/organisms/ForecastChart";
import StockoutCard from "@/components/organisms/StockoutCard";
import OptimizationPanel from "@/components/organisms/OptimizationPanel";
import ExplanationPanel from "@/components/organisms/ExplanationPanel";
import { useAnalyze } from "@/hooks/useAnalyze";
import { AnalyzePayload, ScenarioOverride, ApiError } from "@/services/api";

const BASE_PAYLOAD: AnalyzePayload = {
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

function CardSkeleton() {
    return (
        <div className="h-52 animate-pulse rounded-2xl border border-neutral-800 bg-neutral-900" />
    );
}

/**
 * Simulator page — Client Component.
 * Full interactive scenario modelling using all analysis organisms.
 * Users adjust overrides and immediately see updated deterministic results.
 */
export default function SimulatorPage() {
    const { data, loading, error, runAnalysis } = useAnalyze(BASE_PAYLOAD);
    const [activeScenario, setActiveScenario] = useState<ScenarioOverride | null>(null);

    function handleRunScenario(scenario: ScenarioOverride) {
        setActiveScenario(scenario);
        runAnalysis({ scenario });
    }

    const headerActions = (
        <ScenarioSimulator
            loading={loading}
            onRunScenario={handleRunScenario}
        />
    );

    return (
        <DashboardTemplate
            title="Scenario Simulator"
            subtitle="Model what-if scenarios by overriding trend, weather, and cold-chain inputs"
            headerActions={headerActions}
        >
            {/* Active scenario badge */}
            {activeScenario && (
                <div className="sm:col-span-2 xl:col-span-3 2xl:col-span-4 rounded-xl border border-indigo-800/40 bg-indigo-950/30 px-5 py-3 text-sm text-indigo-300">
                    <span className="font-semibold text-indigo-400">Active scenario: </span>
                    {Object.entries(activeScenario)
                        .map(([k, v]) => `${k.replace(/_/g, " ")} = ${v}`)
                        .join(" · ")}
                </div>
            )}

            {/* Error */}
            {error && (
                <div className="sm:col-span-2 xl:col-span-3 2xl:col-span-4 rounded-2xl border border-red-800/50 bg-red-950/30 px-6 py-5">
                    <p className="text-sm font-semibold text-red-400 uppercase tracking-widest mb-1">
                        {error instanceof ApiError ? error.errorCode : "ERROR"}
                    </p>
                    <p className="text-sm text-red-300/80">{error.message}</p>
                </div>
            )}

            {/* Loading */}
            {loading && !data && (
                <>
                    <CardSkeleton /><CardSkeleton /><CardSkeleton />
                    <CardSkeleton /><CardSkeleton />
                </>
            )}

            {/* Results */}
            {data && (
                <>
                    <RiskCard riskScore={data.risk_result.supplier_risk} />
                    <StockoutCard daysUntilStockout={data.stockout_result.days_until_stockout} />
                    <ForecastChart forecast={data.forecast_result.next_7_days_forecast} />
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
