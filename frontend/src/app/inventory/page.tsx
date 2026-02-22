"use client";

import DashboardTemplate from "@/components/templates/DashboardTemplate";
import InventoryStatus from "@/components/organisms/InventoryStatus";
import StockoutCard from "@/components/organisms/StockoutCard";
import ForecastChart from "@/components/organisms/ForecastChart";
import ExplanationPanel from "@/components/organisms/ExplanationPanel";
import { useAnalyze } from "@/hooks/useAnalyze";
import { NORMAL_PAYLOAD } from "@/lib/mockData";
import { ApiError } from "@/services/api";

function CardSkeleton() {
    return <div className="h-52 animate-pulse rounded-2xl border border-neutral-800 bg-neutral-900" />;
}

export default function InventoryPage() {
    const { data, loading, error, runAnalysis } = useAnalyze(NORMAL_PAYLOAD);

    return (
        <DashboardTemplate
            title="Inventory Management"
            subtitle="Track product freshness, spoilage risk, and how many days of stock you have left"
            headerActions={
                <button
                    onClick={() => runAnalysis()}
                    disabled={loading}
                    className="inline-flex items-center gap-2 rounded-lg border border-neutral-700 bg-neutral-800 px-4 py-2 text-sm font-medium text-neutral-200 transition-colors hover:bg-neutral-700 disabled:opacity-50"
                >
                    {loading ? (
                        <><span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-neutral-500 border-t-indigo-400" /> Checking…</>
                    ) : (
                        <><span className="h-2 w-2 rounded-full bg-indigo-400" /> Refresh</>
                    )}
                </button>
            }
        >
            {error && (
                <div className="sm:col-span-2 xl:col-span-3 rounded-2xl border border-red-800/50 bg-red-950/30 px-6 py-5">
                    <p className="text-sm font-semibold text-red-400 mb-1">
                        {error instanceof ApiError ? error.errorCode : "Error"}
                    </p>
                    <p className="text-sm text-red-300/80">{error.message}</p>
                </div>
            )}

            {loading && !data && (
                <><CardSkeleton /><CardSkeleton /><CardSkeleton /></>
            )}

            {data && (
                <>
                    <InventoryStatus
                        expiryDays={NORMAL_PAYLOAD.expiry_days_remaining}
                        spoilageRisk={data.inventory_result.spoilage_risk}
                        status={data.inventory_result.status}
                    />
                    <StockoutCard daysUntilStockout={data.stockout_result.days_until_stockout} />
                    <ForecastChart forecast={data.forecast_result.next_7_days_forecast} />
                    <ExplanationPanel explanation={data.explanation} />
                </>
            )}
        </DashboardTemplate>
    );
}
