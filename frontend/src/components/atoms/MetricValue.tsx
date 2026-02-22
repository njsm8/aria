import { cn } from "@/lib/utils";

interface MetricValueProps {
    value: string | number;
    unit?: string;
    colorClass?: string;
    className?: string;
}

/**
 * MetricValue — Atom
 * Renders a large tabular metric value with an optional unit suffix.
 * No API calls. No logic.
 */
export function MetricValue({
    value,
    unit,
    colorClass = "text-neutral-100",
    className,
}: MetricValueProps) {
    return (
        <span
            className={cn(
                "text-4xl font-bold tabular-nums tracking-tight",
                colorClass,
                className
            )}
        >
            {value}
            {unit && (
                <span className="ml-1.5 text-lg font-normal text-neutral-500">
                    {unit}
                </span>
            )}
        </span>
    );
}
