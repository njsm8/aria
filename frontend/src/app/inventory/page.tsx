import type { Metadata } from "next";
import DashboardTemplate from "@/components/templates/DashboardTemplate";
import InventoryStatus from "@/components/organisms/InventoryStatus";
import { Card, CardContent, CardHeader, CardDescription, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
    title: "Inventory | SMART-SCM",
    description: "Monitor inventory health, spoilage risk, and storage costs.",
};

/**
 * Inventory page — Server Component.
 * Displays inventory-focused metrics.
 * Full data integration to be implemented with a dedicated inventory hook.
 */
export default function InventoryPage() {
    return (
        <DashboardTemplate
            title="Inventory Management"
            subtitle="Expiry tracking, spoilage risk, and storage cost analysis"
        >
            {/* Live status tile using last known analysis — replace with useInventory hook */}
            <InventoryStatus
                expiryDays={10}
                spoilageRisk={0.1}
                status="WARNING"
            />

            {/* Placeholder tiles */}
            <Card className="rounded-2xl border-neutral-800 bg-neutral-900 shadow-sm">
                <CardHeader>
                    <CardDescription className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                        Storage Cost
                    </CardDescription>
                    <CardTitle className="text-2xl font-bold text-neutral-100">
                        —
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-neutral-500">
                        Connect inventory endpoint to populate storage cost tracking.
                    </p>
                </CardContent>
            </Card>

            <Card className="rounded-2xl border-neutral-800 bg-neutral-900 shadow-sm">
                <CardHeader>
                    <CardDescription className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                        SKU Breakdown
                    </CardDescription>
                    <CardTitle className="text-2xl font-bold text-neutral-100">
                        —
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-neutral-500">
                        Per-SKU expiry and spoilage data will appear here.
                    </p>
                </CardContent>
            </Card>
        </DashboardTemplate>
    );
}
