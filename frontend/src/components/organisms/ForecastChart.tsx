"use client";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

// ── Types ─────────────────────────────────────────────────────────────────────

interface ForecastChartProps {
    /** Array of daily forecast values from the analyze pipeline. No hardcoded data. */
    forecast: number[];
}

// ── Chart data transformer ────────────────────────────────────────────────────

function toChartData(forecast: number[]) {
    return forecast.map((value, index) => ({
        day: `Day ${index + 1}`,
        units: value,
    }));
}

// ── Custom tooltip ────────────────────────────────────────────────────────────

function ChartTooltip({
    active,
    payload,
    label,
}: {
    active?: boolean;
    payload?: Array<{ value: number }>;
    label?: string;
}) {
    if (!active || !payload?.length) return null;

    return (
        <div className="rounded-lg border border-neutral-700 bg-neutral-900/95 px-3 py-2 text-xs shadow-xl backdrop-blur-sm">
            <p className="font-medium text-neutral-300">{label}</p>
            <p className="tabular-nums text-indigo-400">
                {payload[0].value.toLocaleString()} units
            </p>
        </div>
    );
}

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * ForecastChart — Atomic Design: Organism
 *
 * Renders a Recharts LineChart for the 7-day demand forecast.
 * Colors are sourced from CSS custom properties — no hardcoded hex values.
 * No API calls, no numeric logic — receives pre-computed values as props.
 */
export default function ForecastChart({ forecast }: ForecastChartProps) {
    if (!forecast.length) {
        return (
            <div className="flex h-48 items-center justify-center rounded-2xl border border-neutral-800 bg-neutral-900">
                <p className="text-sm text-neutral-500">No forecast data available.</p>
            </div>
        );
    }

    const data = toChartData(forecast);

    return (
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6 shadow-sm">
            {/* Card header */}
            <div className="mb-5 flex items-start justify-between">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                        Demand Forecast
                    </p>
                    <p className="mt-0.5 text-sm text-neutral-400">
                        {forecast.length}-day projected demand
                    </p>
                </div>
                <span className="rounded-md border border-indigo-700/40 bg-indigo-950/60 px-2.5 py-1 text-xs font-medium text-indigo-300">
                    Confidence: Medium
                </span>
            </div>

            {/* Chart */}
            <ResponsiveContainer width="100%" height={220}>
                <LineChart
                    data={data}
                    margin={{ top: 4, right: 8, left: -16, bottom: 0 }}
                >
                    <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="var(--color-neutral-800, #262626)"
                        vertical={false}
                    />
                    <XAxis
                        dataKey="day"
                        tick={{ fontSize: 11, fill: "var(--color-neutral-500, #737373)" }}
                        axisLine={false}
                        tickLine={false}
                    />
                    <YAxis
                        tick={{ fontSize: 11, fill: "var(--color-neutral-500, #737373)" }}
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(v: number) => v.toLocaleString()}
                    />
                    <Tooltip content={<ChartTooltip />} cursor={{ stroke: "var(--color-neutral-700, #404040)", strokeWidth: 1 }} />
                    <Line
                        type="monotone"
                        dataKey="units"
                        stroke="var(--color-indigo-400, #818cf8)"
                        strokeWidth={2}
                        dot={{
                            r: 3.5,
                            fill: "var(--color-indigo-400, #818cf8)",
                            strokeWidth: 0,
                        }}
                        activeDot={{
                            r: 5,
                            fill: "var(--color-indigo-300, #a5b4fc)",
                            strokeWidth: 0,
                        }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
