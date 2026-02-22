"use client";

import { useEffect } from "react";
import DashboardTemplate from "@/components/templates/DashboardTemplate";
import MarketTrends from "@/components/organisms/MarketTrends";
import ActionableInsights from "@/components/organisms/ActionableInsights";
import InventoryTable from "@/components/organisms/InventoryTable";
import SupplierTable from "@/components/organisms/SupplierTable";
import RiskCard from "@/components/organisms/RiskCard";
import StockoutCard from "@/components/organisms/StockoutCard";
import ForecastChart from "@/components/organisms/ForecastChart";
import ExplanationPanel from "@/components/organisms/ExplanationPanel";

import { useTrends } from "@/hooks/useTrends";
import { useInsights } from "@/hooks/useInsights";
import { useAnalyze } from "@/hooks/useAnalyze";

import { PRODUCTS, RAW_MATERIALS, SUPPLIERS, NORMAL_PAYLOAD } from "@/lib/mockData";

export default function DashboardClient() {
    const { data: trendsData, loading: trendsLoading } = useTrends();
    const { data: insightsData, loading: insightsLoading, runInsights } = useInsights();
    const { data: analyzeData, loading: analyzeLoading } = useAnalyze(NORMAL_PAYLOAD);

    // Fire insights generation once trends and analyze are ready (simulate full pipeline)
    useEffect(() => {
        if (trendsData && analyzeData && !insightsData && !insightsLoading) {
            runInsights({
                products: PRODUCTS,
                raw_materials: RAW_MATERIALS,
                trends: trendsData.trends
            });
        }
    }, [trendsData, analyzeData, insightsData, insightsLoading, runInsights]);

    return (
        <DashboardTemplate
            title="Frozen Food Operations"
            subtitle="Live multi-tier supply chain insights — Finished Goods & Raw Materials"
        >
            {/* 1. Market Trends strip (Full Width) */}
            <div className="sm:col-span-2 xl:col-span-3 -mx-2">
                <MarketTrends trends={trendsData?.trends ?? []} loading={trendsLoading} />
            </div>

            {/* 2. Actionable Insights from LLM (Full Width) */}
            <div className="sm:col-span-2 xl:col-span-3">
                <div className="mb-4">
                    <h2 className="text-lg font-bold tracking-tight text-neutral-100">AI Recommendations</h2>
                    <p className="text-sm text-neutral-500">Suggested actions based on stock, expiry, and market trends.</p>
                </div>
                <ActionableInsights insights={insightsData?.insights ?? []} loading={insightsLoading} />
            </div>

            {/* 3. Inventory Table (Finished + Raw) */}
            <div className="sm:col-span-2 xl:col-span-3">
                <InventoryTable items={[...PRODUCTS, ...RAW_MATERIALS]} loading={false} />
            </div>

            {/* 4. Suppliers Table */}
            <div className="sm:col-span-2 xl:col-span-3">
                <SupplierTable suppliers={SUPPLIERS} loading={false} />
            </div>

            {/* 5. Drilldown Cards for Primary Product (Nuggets placeholder) */}
            <div className="sm:col-span-2 xl:col-span-3 mt-4 pt-8 border-t border-neutral-800/60">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-bold tracking-tight text-neutral-100">Product Drilldown: Crispy Chicken Nuggets</h2>
                        <p className="text-sm text-neutral-500">Detailed supply and demand metrics for FF-001</p>
                    </div>
                </div>
            </div>

            {analyzeData && (
                <>
                    <RiskCard riskScore={analyzeData.risk_result.supplier_risk} />
                    <StockoutCard daysUntilStockout={analyzeData.stockout_result.days_until_stockout} />
                    <ForecastChart forecast={analyzeData.forecast_result.next_7_days_forecast} />
                    {/* Make ExplanationPanel span full width underneath */}
                    <div className="sm:col-span-2 xl:col-span-3">
                        <ExplanationPanel explanation={analyzeData.explanation} />
                    </div>
                </>
            )}

            {analyzeLoading && !analyzeData && (
                <div className="sm:col-span-2 xl:col-span-3 h-40 animate-pulse rounded-2xl border border-neutral-800 bg-neutral-900" />
            )}
        </DashboardTemplate>
    );
}
