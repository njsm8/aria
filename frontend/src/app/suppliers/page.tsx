"use client";

import DashboardTemplate from "@/components/templates/DashboardTemplate";
import SupplierTable from "@/components/organisms/SupplierTable";
import RiskCard from "@/components/organisms/RiskCard";
import OptimizationPanel from "@/components/organisms/OptimizationPanel";
import ExplanationPanel from "@/components/organisms/ExplanationPanel";
import { useAnalyze } from "@/hooks/useAnalyze";
import { NORMAL_PAYLOAD, SUPPLIERS } from "@/lib/mockData";
import { ApiError } from "@/services/api";

function CardSkeleton() {
    return <div className="h-52 animate-pulse rounded-2xl border border-neutral-800 bg-neutral-900" />;
}

export default function SuppliersPage() {
    const { data, loading, error, runAnalysis } = useAnalyze(NORMAL_PAYLOAD);

    return (
        <DashboardTemplate
            title="Supplier Management"
            subtitle="Check how reliable your supplier is and whether you should switch to your backup"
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
                    <div className="sm:col-span-2 xl:col-span-3">
                        <SupplierTable suppliers={SUPPLIERS} />
                    </div>
                    <RiskCard riskScore={data.risk_result.supplier_risk} />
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
