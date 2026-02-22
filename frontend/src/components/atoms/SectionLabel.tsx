import { cn } from "@/lib/utils";

interface SectionLabelProps {
    children: React.ReactNode;
    className?: string;
}

/**
 * SectionLabel — Atom
 * Small uppercase tracking label used as an eyebrow above card content.
 * No API calls. No logic.
 */
export function SectionLabel({ children, className }: SectionLabelProps) {
    return (
        <span
            className={cn(
                "text-xs font-semibold uppercase tracking-widest text-neutral-500",
                className
            )}
        >
            {children}
        </span>
    );
}
