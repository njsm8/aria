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
        label: "Critical",
        badgeClass:
            "bg-red-600/20 text-red-400 border border-red-600/30 hover:bg-red-600/20",
        expiryClass: "text-red-400",
        icon: "⚠",
    },
    WARNING: {
        label: "Warning",
        badgeClass:
            "bg-amber-500/20 text-amber-400 border border-amber-500/30 hover:bg-amber-500/20",
        expiryClass: "text-amber-400",
        icon: "◎",
    },
    SAFE: {
        label: "Safe",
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
    /** Remaining shelf life in days. Pre-computed by backend. */
    expiryDays: number;
    /** Spoilage probability (0–1). Pre-computed by backend. */
    spoilageRisk: number;
    /** Classified status from inventory service. */
    status: InventoryStatus;
}

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * InventoryStatus — Atomic Design: Organism
 *
 * Displays expiry days, spoilage risk %, and status badge.
 * All values received as props — no API calls, no computation.
 */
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
                            Inventory Health
                        </CardDescription>
                        <CardTitle className={`mt-1 flex items-center gap-2 text-2xl font-bold tracking-tight ${config.expiryClass}`}>
                            <span className="text-base">{config.icon}</span>
                            {expiryDays}
                            <span className="text-base font-normal text-neutral-500">
                                days left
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
                        label="Expiry Days Remaining"
                        value={`${expiryDays} days`}
                        valueClass={config.expiryClass}
                    />
                    <MetricRow
                        label="Spoilage Risk"
                        value={`${spoilagePercent}%`}
                        valueClass={
                            spoilageRisk >= 0.5
                                ? "text-red-400"
                                : spoilageRisk >= 0.2
                                    ? "text-amber-400"
                                    : "text-emerald-400"
                        }
                        sub="Probability of spoilage before expiry"
                    />
                    <MetricRow
                        label="Status Classification"
                        value={status}
                        valueClass={config.expiryClass}
                        sub={
                            status === "CRITICAL"
                                ? "< 7 days threshold"
                                : status === "WARNING"
                                    ? "< 14 days threshold"
                                    : "> 14 days threshold"
                        }
                    />
                </div>
            </CardContent>
        </Card>
    );
}
