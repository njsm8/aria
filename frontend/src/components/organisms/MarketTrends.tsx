import {
    Card,
    CardContent,
    CardHeader,
    CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExpectedTrendItem } from "@/services/api.types";

interface MarketTrendsProps {
    trends: ExpectedTrendItem[];
    loading?: boolean;
}

export default function MarketTrends({ trends, loading }: MarketTrendsProps) {
    if (loading) {
        return (
            <div className="flex gap-4 overflow-hidden pb-4">
                {[1, 2, 3, 4].map((i) => (
                    <Card key={i} className="min-w-[300px] shrink-0 animate-pulse border-neutral-800 bg-neutral-900 border" />
                ))}
            </div>
        );
    }

    if (!trends || trends.length === 0) return null;

    return (
        <div className="relative">
            <div className="-mx-8 flex gap-4 overflow-x-auto px-8 pb-4 scrollbar-hide">
                {trends.map((trend, idx) => (
                    <Card
                        key={idx}
                        className="w-[320px] shrink-0 rounded-xl border border-neutral-800 bg-neutral-900 shadow-sm gap-0"
                    >
                        <CardHeader className="pb-2 p-4">
                            <div className="flex items-start justify-between gap-3">
                                <CardDescription className="text-[10px] font-semibold uppercase tracking-widest text-neutral-500 line-clamp-1">
                                    {trend.category}
                                </CardDescription>
                                <Badge
                                    className={`shrink-0 text-[10px] font-semibold px-1.5 py-0 rounded ${trend.impact === "HIGH" ? "bg-red-500/20 text-red-500" :
                                        trend.impact === "MEDIUM" ? "bg-amber-500/20 text-amber-500" :
                                            "bg-emerald-500/20 text-emerald-500"
                                        }`}
                                >
                                    {trend.impact}
                                </Badge>
                            </div>
                            <h3 className="mt-1 text-sm font-bold leading-tight text-neutral-200 line-clamp-2">
                                {trend.headline}
                            </h3>
                        </CardHeader>
                        <CardContent className="p-4 pt-0">
                            <p className="text-xs text-neutral-400 line-clamp-3 leading-relaxed">
                                {trend.summary}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Fade edges */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black to-transparent" />
        </div>
    );
}
