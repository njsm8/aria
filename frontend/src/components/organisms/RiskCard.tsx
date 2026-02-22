import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// ── Risk classification ───────────────────────────────────────────────────────

type RiskLevel = "critical" | "warning" | "safe";

function getRiskLevel(score: number): RiskLevel {
    if (score > 0.6) return "critical";
    if (score >= 0.3) return "warning";
    return "safe";
}

const RISK_CONFIG: Record<
    RiskLevel,
    {
        label: string;
        badgeClass: string;
        scoreClass: string;
        barClass: string;
        description: string;
    }
> = {
    critical: {
        label: "High Risk",
        badgeClass:
            "bg-red-600/20 text-red-400 border border-red-600/30 hover:bg-red-600/20",
        scoreClass: "text-red-400",
        barClass: "bg-red-500",
        description: "Supplier reliability is severely compromised. Immediate action required.",
    },
    warning: {
        label: "Moderate Risk",
        badgeClass:
            "bg-amber-500/20 text-amber-400 border border-amber-500/30 hover:bg-amber-500/20",
        scoreClass: "text-amber-400",
        barClass: "bg-amber-400",
        description: "Elevated supplier risk detected. Monitor closely and prepare contingencies.",
    },
    safe: {
        label: "Low Risk",
        badgeClass:
            "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20",
        scoreClass: "text-emerald-400",
        barClass: "bg-emerald-500",
        description: "Supplier performance within acceptable thresholds.",
    },
};

// ── Props ─────────────────────────────────────────────────────────────────────

interface RiskCardProps {
    /** Pre-computed risk score from the backend (0–1). No computation done here. */
    riskScore: number;
}

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * RiskCard — Atomic Design: Organism
 *
 * Displays the supplier risk score from the analyze pipeline.
 * Derives risk level from score thresholds — no API calls, no numeric logic.
 * Uses Shadcn Card + Badge with custom variant classes for warning/success levels.
 */
export default function RiskCard({ riskScore }: RiskCardProps) {
    const level = getRiskLevel(riskScore);
    const config = RISK_CONFIG[level];
    const fillPercent = Math.min(Math.max(riskScore * 100, 0), 100);

    return (
        <Card className="rounded-2xl border-neutral-800 bg-neutral-900 shadow-sm gap-0">
            <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <CardDescription className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                            Supplier Risk
                        </CardDescription>
                        <CardTitle
                            className={`mt-1 text-4xl font-bold tabular-nums tracking-tight ${config.scoreClass}`}
                        >
                            {riskScore.toFixed(2)}
                        </CardTitle>
                    </div>

                    {/* Risk level badge — uses custom className since no warning/success variant in Shadcn */}
                    <Badge className={`mt-1 shrink-0 text-xs font-semibold ${config.badgeClass}`}>
                        {config.label}
                    </Badge>
                </div>
            </CardHeader>

            <CardContent className="pt-4 flex flex-col gap-4">
                {/* Score bar */}
                <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-xs text-neutral-500">
                        <span>0.0</span>
                        <span>1.0</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-800">
                        <div
                            className={`h-full rounded-full transition-all duration-700 ${config.barClass}`}
                            style={{ width: `${fillPercent}%` }}
                        />
                    </div>
                    {/* Threshold markers */}
                    <div className="relative h-3 w-full">
                        <span
                            className="absolute -translate-x-1/2 text-[10px] text-neutral-600"
                            style={{ left: "30%" }}
                        >
                            0.3
                        </span>
                        <span
                            className="absolute -translate-x-1/2 text-[10px] text-neutral-600"
                            style={{ left: "60%" }}
                        >
                            0.6
                        </span>
                    </div>
                </div>

                {/* Contextual description */}
                <p className="text-sm text-neutral-400 leading-relaxed">
                    {config.description}
                </p>
            </CardContent>
        </Card>
    );
}
