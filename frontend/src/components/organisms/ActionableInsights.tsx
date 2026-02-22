import {
    Card,
    CardContent,
    CardHeader,
    CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExpectedInsightItem } from "@/services/api.types";

interface ActionableInsightsProps {
    insights: ExpectedInsightItem[];
    loading?: boolean;
}

const URGENCY_STYLES = {
    CRITICAL: { border: "border-red-900/50", bg: "bg-red-950/20", badge: "bg-red-500/20 text-red-400" },
    HIGH: { border: "border-amber-900/40", bg: "bg-amber-950/10", badge: "bg-amber-500/20 text-amber-400" },
    MEDIUM: { border: "border-blue-900/40", bg: "bg-blue-950/10", badge: "bg-blue-500/20 text-blue-400" },
    LOW: { border: "border-neutral-800", bg: "bg-neutral-900", badge: "bg-neutral-800 text-neutral-400" },
} as const;

export default function ActionableInsights({ insights, loading }: ActionableInsightsProps) {
    if (loading) {
        return (
            <div className="flex gap-4 overflow-hidden pb-4">
                {[1, 2, 3, 4].map((i) => (
                    <Card key={i} className="min-w-[280px] h-40 shrink-0 animate-pulse border-neutral-800 bg-neutral-900" />
                ))}
            </div>
        );
    }

    if (!insights || insights.length === 0) return null;

    // Use order preservation from backend
    return (
        <div className="relative">
            <div className="-mx-8 flex gap-4 overflow-x-auto px-8 pb-4 scrollbar-hide">
                {insights.map((insight, idx) => {
                    const style = URGENCY_STYLES[insight.urgency];

                    return (
                        <Card
                            key={idx}
                            className={`w-[280px] shrink-0 rounded-xl border shadow-sm gap-0 flex flex-col ${style.border} ${style.bg}`}
                        >
                            <CardHeader className="pb-2 p-5 flex-1">
                                <div className="flex items-start justify-between gap-2">
                                    <CardDescription className="text-[10px] font-semibold uppercase tracking-widest text-neutral-500 flex items-center gap-1.5">
                                        <span className="text-sm">{insight.emoji}</span>
                                        <span className="truncate max-w-[140px]" title={insight.entity_name}>
                                            {insight.entity_name}
                                        </span>
                                    </CardDescription>
                                    <Badge className={`shrink-0 text-[10px] font-semibold px-1.5 py-0 rounded ${style.badge}`}>
                                        {insight.urgency}
                                    </Badge>
                                </div>

                                <h3 className="mt-2 text-base font-bold leading-snug text-neutral-200">
                                    {insight.headline}
                                </h3>

                                <p className="mt-2 text-xs text-neutral-400 leading-relaxed">
                                    {insight.detail}
                                </p>
                            </CardHeader>

                            <CardContent className="p-5 pt-0 mt-auto">
                                <button className="w-full mt-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 transition-colors py-2 px-4 text-xs font-medium text-white shadow-sm flex items-center justify-center gap-2">
                                    {getButtonLabel(insight.action_type)}
                                </button>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Fade edges */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black to-transparent" />
        </div>
    );
}

function getButtonLabel(actionType: string): string {
    switch (actionType) {
        case "DISCOUNT": return "Apply Discount";
        case "COMBO": return "Create Promo Bundle";
        case "FLASH_SALE": return "Start Flash Sale";
        case "REORDER": return "Draft Order";
        case "PRODUCTION_PUSH": return "Adjust Shift Plan";
        case "SUPPLY_REROUTE": return "Find Alternate Supplier";
        case "DEMAND_PREP": return "Update Inventory Strategy";
        case "HOLD": return "Hide Alert";
        default: return "Take Action";
    }
}
