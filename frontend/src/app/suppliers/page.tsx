import type { Metadata } from "next";
import DashboardTemplate from "@/components/templates/DashboardTemplate";
import RiskCard from "@/components/organisms/RiskCard";
import OptimizationPanel from "@/components/organisms/OptimizationPanel";
import { Card, CardContent, CardHeader, CardDescription, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
    title: "Suppliers | SMART-SCM",
    description: "Supplier risk scoring, performance tracking, and switch recommendations.",
};

/**
 * Suppliers page — Server Component.
 * Displays supplier risk and optimization recommendations.
 */
export default function SuppliersPage() {
    return (
        <DashboardTemplate
            title="Supplier Management"
            subtitle="Risk scoring, on-time performance, and switch recommendations"
        >
            {/* Live risk tile — replace with useSuppliers hook for dynamic data */}
            <RiskCard riskScore={0.3} />

            <OptimizationPanel
                recommendSwitch={false}
                reasoning="Primary risk (0.30) is within acceptable thresholds. Alternate supplier not required."
            />

            <Card className="rounded-2xl border-neutral-800 bg-neutral-900 shadow-sm">
                <CardHeader>
                    <CardDescription className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                        On-Time Rate
                    </CardDescription>
                    <CardTitle className="text-2xl font-bold text-neutral-100">
                        —
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-neutral-500">
                        Historical on-time delivery rate per supplier will appear here.
                    </p>
                </CardContent>
            </Card>

            <Card className="rounded-2xl border-neutral-800 bg-neutral-900 shadow-sm">
                <CardHeader>
                    <CardDescription className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                        Port Congestion Index
                    </CardDescription>
                    <CardTitle className="text-2xl font-bold text-neutral-100">
                        —
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-neutral-500">
                        Real-time port congestion signals will be integrated here.
                    </p>
                </CardContent>
            </Card>
        </DashboardTemplate>
    );
}
