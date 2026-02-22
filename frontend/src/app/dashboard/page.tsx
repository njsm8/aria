import type { Metadata } from "next";
import DashboardClient from "./DashboardClient";

export const metadata: Metadata = {
    title: "Dashboard | SMART-SCM",
    description:
        "Real-time supply chain risk, forecast, inventory, stockout, and optimization analysis.",
};

/**
 * Dashboard page — Server Component.
 * Renders DashboardClient as the "use client" boundary.
 * Metadata and SEO handled here; all interactivity lives in DashboardClient.
 */
export default function DashboardPage() {
    return <DashboardClient />;
}
