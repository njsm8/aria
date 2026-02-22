import {
    Card,
    CardContent,
    CardHeader,
    CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// ── Config ────────────────────────────────────────────────────────────────────

const SWITCH_CONFIG = {
    true: {
        label: "Change Supplier",
        headline: "Switch to Your Backup Supplier",
        headlineClass: "text-emerald-400",
        badgeClass:
            "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20",
        borderClass: "border-emerald-800/40",
        glowClass: "bg-emerald-500/5",
        iconBg: "bg-emerald-500/15 text-emerald-400",
        icon: (
            <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
                <path
                    fillRule="evenodd"
                    d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                    clipRule="evenodd"
                />
            </svg>
        ),
    },
    false: {
        label: "Stay with Current Supplier",
        headline: "Keep Using Your Current Supplier",
        headlineClass: "text-neutral-300",
        badgeClass:
            "bg-neutral-700/40 text-neutral-400 border border-neutral-600/40 hover:bg-neutral-700/40",
        borderClass: "border-neutral-800",
        glowClass: "bg-transparent",
        iconBg: "bg-neutral-700/40 text-neutral-400",
        icon: (
            <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
                <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z"
                    clipRule="evenodd"
                />
            </svg>
        ),
    },
} as const;

// ── Props ─────────────────────────────────────────────────────────────────────

interface OptimizationPanelProps {
    recommendSwitch: boolean;
    reasoning: string;
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function OptimizationPanel({
    recommendSwitch,
    reasoning,
}: OptimizationPanelProps) {
    const config = SWITCH_CONFIG[String(recommendSwitch) as "true" | "false"];

    return (
        <Card
            className={`rounded-2xl border shadow-sm gap-0 ${config.borderClass} ${config.glowClass} bg-neutral-900`}
        >
            <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3">
                    <CardDescription className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                        What Should We Do?
                    </CardDescription>
                    <Badge className={`shrink-0 text-xs font-semibold ${config.badgeClass}`}>
                        {config.label}
                    </Badge>
                </div>

                {/* Large recommendation */}
                <div className="mt-3 flex items-center gap-3">
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${config.iconBg}`}>
                        {config.icon}
                    </span>
                    <h2 className={`text-xl font-bold leading-tight tracking-tight ${config.headlineClass}`}>
                        {config.headline}
                    </h2>
                </div>
            </CardHeader>

            <CardContent className="pt-0">
                <div className="mb-4 h-px w-full bg-neutral-800/60" />
                <div className="flex flex-col gap-1.5">
                    <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                        Why?
                    </p>
                    <p className="text-sm leading-relaxed text-neutral-300">
                        {reasoning}
                    </p>
                </div>
            </CardContent>
        </Card>
    );
}
