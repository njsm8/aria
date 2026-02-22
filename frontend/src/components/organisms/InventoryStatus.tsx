import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// ── Status config ─────────────────────────────────────────────────────────────

type InventoryStatus = "SAFE" | "WARNING" | "CRITICAL";

const STATUS_CONFIG: Record<
    InventoryStatus,
    {
        label: string;
        badgeClass: string;
        expiryClass: string;
        icon: string;
    }
> = {
    CRITICAL: {
        label: "Needs Urgent Attention",
        badgeClass:
            "bg-red-600/20 text-red-400 border border-red-600/30 hover:bg-red-600/20",
        expiryClass: "text-red-400",
        icon: "⚠",
    },
    WARNING: {
        label: "Needs Attention",
        badgeClass:
            "bg-amber-500/20 text-amber-400 border border-amber-500/30 hover:bg-amber-500/20",
        expiryClass: "text-amber-400",
        icon: "◎",
    },
    SAFE: {
        label: "All Good",
        badgeClass:
            "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20",
        expiryClass: "text-emerald-400",
        icon: "✓",
    },
};

// ── Metric row ────────────────────────────────────────────────────────────────

function MetricRow({
    label,
    value,
    valueClass,
    sub,
}: {
    label: string;
    value: string;
    valueClass?: string;
    sub?: string;
}) {
    return (
        <div className="flex items-center justify-between gap-4 py-3 border-b border-neutral-800/60 last:border-0">
            <span className="text-sm text-neutral-400">{label}</span>
            <div className="text-right">
                <span className={`text-sm font-semibold tabular-nums ${valueClass ?? "text-neutral-100"}`}>
                    {value}
                </span>
                {sub && <p className="text-xs text-neutral-500 mt-0.5">{sub}</p>}
            </div>
        </div>
    );
}

// ── Props ─────────────────────────────────────────────────────────────────────

interface InventoryStatusProps {
    expiryDays: number;
    spoilageRisk: number;
    status: InventoryStatus;
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function InventoryStatus({
    expiryDays,
    spoilageRisk,
    status,
}: InventoryStatusProps) {
    const config = STATUS_CONFIG[status];
    const spoilagePercent = (spoilageRisk * 100).toFixed(1);

    return (
        <Card className="rounded-2xl border-neutral-800 bg-neutral-900 shadow-sm gap-0">
            <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <CardDescription className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                            Product Freshness
                        </CardDescription>
                        <CardTitle className={`mt-1 flex items-center gap-2 text-2xl font-bold tracking-tight ${config.expiryClass}`}>
                            <span className="text-base">{config.icon}</span>
                            {expiryDays}
                            <span className="text-base font-normal text-neutral-500">
                                days before expiry
                            </span>
                        </CardTitle>
                    </div>

                    <Badge className={`mt-1 shrink-0 text-xs font-semibold ${config.badgeClass}`}>
                        {config.label}
                    </Badge>
                </div>
            </CardHeader>

            <CardContent className="pt-4">
                <div className="flex flex-col">
                    <MetricRow
                        label="Days Until Products Expire"
                        value={`${expiryDays} days`}
                        valueClass={config.expiryClass}
                    />
                    <MetricRow
                        label="Chance of Spoilage"
                        value={`${spoilagePercent}%`}
                        valueClass={
                            spoilageRisk >= 0.5
                                ? "text-red-400"
                                : spoilageRisk >= 0.2
                                    ? "text-amber-400"
                                    : "text-emerald-400"
                        }
                        sub="Likelihood products will spoil before they're sold"
                    />
                    <MetricRow
                        label="Overall Condition"
                        value={
                            status === "CRITICAL" ? "Urgent — act today"
                                : status === "WARNING" ? "Monitor closely"
                                    : "Good condition"
                        }
                        valueClass={config.expiryClass}
                        sub={
                            status === "CRITICAL"
                                ? "Products are expiring very soon"
                                : status === "WARNING"
                                    ? "Expiry is approaching — keep watching"
                                    : "Products have plenty of shelf life remaining"
                        }
                    />
                </div>
            </CardContent>
        </Card>
    );
}
