import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// ── Stockout classification ───────────────────────────────────────────────────

type StockoutLevel = "critical" | "warning" | "safe";

function getStockoutLevel(days: number): StockoutLevel {
    if (days < 5) return "critical";
    if (days <= 10) return "warning";
    return "safe";
}

const STOCKOUT_CONFIG: Record<
    StockoutLevel,
    {
        label: string;
        badgeClass: string;
        valueClass: string;
        ringClass: string;
        description: string;
    }
> = {
    critical: {
        label: "Order Now!",
        badgeClass:
            "bg-red-600/20 text-red-400 border border-red-600/30 hover:bg-red-600/20",
        valueClass: "text-red-400",
        ringClass: "ring-red-500/30",
        description:
            "You'll run out of stock in less than 5 days. Place an emergency order immediately.",
    },
    warning: {
        label: "Order Soon",
        badgeClass:
            "bg-amber-500/20 text-amber-400 border border-amber-500/30 hover:bg-amber-500/20",
        valueClass: "text-amber-400",
        ringClass: "ring-amber-500/30",
        description:
            "You have less than 10 days of stock left. Start the reorder process today.",
    },
    safe: {
        label: "Well Stocked",
        badgeClass:
            "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20",
        valueClass: "text-emerald-400",
        ringClass: "ring-emerald-500/30",
        description:
            "You have plenty of stock on hand. Keep an eye on demand in case it spikes.",
    },
};

// ── Props ─────────────────────────────────────────────────────────────────────

interface StockoutCardProps {
    /** Pre-computed days until stockout from the backend. No computation done here. */
    daysUntilStockout: number | null;
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function StockoutCard({ daysUntilStockout }: StockoutCardProps) {
    const isIndeterminate = daysUntilStockout === null;
    const level = isIndeterminate ? "safe" : getStockoutLevel(daysUntilStockout);
    const config = STOCKOUT_CONFIG[level];
    const displayValue = isIndeterminate ? "∞" : daysUntilStockout.toFixed(1);

    return (
        <Card className="rounded-2xl border-neutral-800 bg-neutral-900 shadow-sm gap-0">
            <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <CardDescription className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                            Days of Stock Left
                        </CardDescription>
                        <CardTitle
                            className={`mt-1 text-4xl font-bold tabular-nums tracking-tight ${config.valueClass}`}
                        >
                            {displayValue}
                            {!isIndeterminate && (
                                <span className="ml-1.5 text-lg font-normal text-neutral-500">
                                    days
                                </span>
                            )}
                        </CardTitle>
                    </div>

                    <Badge className={`mt-1 shrink-0 text-xs font-semibold ${config.badgeClass}`}>
                        {config.label}
                    </Badge>
                </div>
            </CardHeader>

            <CardContent className="pt-5 flex flex-col gap-4">
                {/* Urgency ring */}
                <div className="flex items-center gap-4">
                    <div
                        className={`h-14 w-14 shrink-0 rounded-full ring-4 ${config.ringClass} flex items-center justify-center bg-neutral-800`}
                    >
                        <span className={`text-lg font-bold ${config.valueClass}`}>
                            {isIndeterminate ? "∞" : Math.floor(daysUntilStockout ?? 0)}
                        </span>
                    </div>

                    {/* Plain-English threshold guide */}
                    <div className="flex flex-col gap-1 text-xs text-neutral-500">
                        <span className="flex items-center gap-1.5">
                            <span className="inline-block h-1.5 w-1.5 rounded-full bg-red-500" />
                            Under 5 days — order immediately
                        </span>
                        <span className="flex items-center gap-1.5">
                            <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-400" />
                            5 to 10 days — order soon
                        </span>
                        <span className="flex items-center gap-1.5">
                            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Over 10 days — you&apos;re fine
                        </span>
                    </div>
                </div>

                <p className="text-sm text-neutral-400 leading-relaxed">
                    {isIndeterminate
                        ? "Demand is very low right now, so stock isn't at risk of running out."
                        : config.description}
                </p>
            </CardContent>
        </Card>
    );
}
