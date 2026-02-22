import { SectionLabel } from "@/components/atoms/SectionLabel";
import { MetricValue } from "@/components/atoms/MetricValue";

interface StatBlockProps {
    label: string;
    value: string | number;
    unit?: string;
    colorClass?: string;
}

/**
 * StatBlock — Molecule
 * Combines SectionLabel + MetricValue into a vertical label-over-value block.
 * No API calls. No business logic.
 */
export function StatBlock({ label, value, unit, colorClass }: StatBlockProps) {
    return (
        <div className="flex flex-col gap-1">
            <SectionLabel>{label}</SectionLabel>
            <MetricValue value={value} unit={unit} colorClass={colorClass} />
        </div>
    );
}
