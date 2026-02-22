import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

// ── Types ─────────────────────────────────────────────────────────────────────

type StatusVariant = "success" | "warning" | "destructive" | "neutral";

interface StatusBadgeProps {
    label: string;
    variant: StatusVariant;
    className?: string;
}

const VARIANT_CLASS: Record<StatusVariant, string> = {
    success:
        "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20",
    warning:
        "bg-amber-500/20 text-amber-400 border border-amber-500/30 hover:bg-amber-500/20",
    destructive:
        "bg-red-600/20 text-red-400 border border-red-600/30 hover:bg-red-600/20",
    neutral:
        "bg-neutral-700/40 text-neutral-400 border border-neutral-600/40 hover:bg-neutral-700/40",
};

/**
 * StatusBadge — Atom
 * Wraps Shadcn Badge with the project's 4-variant colour system.
 * No API calls. No logic. Pure display.
 */
export function StatusBadge({ label, variant, className }: StatusBadgeProps) {
    return (
        <Badge
            className={cn(
                "text-xs font-semibold shrink-0",
                VARIANT_CLASS[variant],
                className
            )}
        >
            {label}
        </Badge>
    );
}
