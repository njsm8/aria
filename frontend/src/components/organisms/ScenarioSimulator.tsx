"use client";

import { useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
    DialogTrigger,
    DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScenarioOverride } from "@/services/api";

// ── Form state ────────────────────────────────────────────────────────────────

interface ScenarioFormValues {
    trend_multiplier: string;
    weather_severity_override: string;
    cold_chain_multiplier: string;
}

const EMPTY_FORM: ScenarioFormValues = {
    trend_multiplier: "",
    weather_severity_override: "",
    cold_chain_multiplier: "",
};

// ── Field config ──────────────────────────────────────────────────────────────

const FIELDS: Array<{
    key: keyof ScenarioFormValues;
    label: string;
    description: string;
    placeholder: string;
    min: number;
    max?: number;
    step: number;
}> = [
        {
            key: "trend_multiplier",
            label: "Trend Multiplier",
            description: "Scales the demand forecast. 1.0 = baseline, 1.5 = +50% demand.",
            placeholder: "e.g. 1.2",
            min: 0,
            step: 0.01,
        },
        {
            key: "weather_severity_override",
            label: "Weather Severity Override",
            description: "Risk weighting for adverse weather conditions (0.0 – 1.0).",
            placeholder: "e.g. 0.8",
            min: 0,
            max: 1,
            step: 0.01,
        },
        {
            key: "cold_chain_multiplier",
            label: "Cold Chain Multiplier",
            description: "Scales spoilage risk for cold chain sensitivity (≥ 0.0).",
            placeholder: "e.g. 1.5",
            min: 0,
            step: 0.01,
        },
    ];

// ── Helpers ───────────────────────────────────────────────────────────────────

function parseOverrides(form: ScenarioFormValues): ScenarioOverride {
    const overrides: ScenarioOverride = {};

    const trend = parseFloat(form.trend_multiplier);
    if (!isNaN(trend) && trend >= 0) overrides.trend_multiplier = trend;

    const weather = parseFloat(form.weather_severity_override);
    if (!isNaN(weather) && weather >= 0 && weather <= 1)
        overrides.weather_severity_override = weather;

    const cc = parseFloat(form.cold_chain_multiplier);
    if (!isNaN(cc) && cc >= 0) overrides.cold_chain_multiplier = cc;

    return overrides;
}

function hasAnyValue(form: ScenarioFormValues): boolean {
    return Object.values(form).some((v) => v.trim() !== "");
}

// ── Props ─────────────────────────────────────────────────────────────────────

interface ScenarioSimulatorProps {
    /** Injected from DashboardClient — triggers reanalysis with scenario overrides. */
    onRunScenario: (scenario: ScenarioOverride) => void;
    /** Disable trigger button while analysis is in flight. */
    loading?: boolean;
}

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * ScenarioSimulator — Atomic Design: Organism
 *
 * A Shadcn Dialog form that collects optional scenario override values and
 * calls onRunScenario with the parsed overrides on submit.
 * No API calls, no numeric logic — input parsing only (string → number | undefined).
 */
export default function ScenarioSimulator({
    onRunScenario,
    loading = false,
}: ScenarioSimulatorProps) {
    const [open, setOpen] = useState(false);
    const [form, setForm] = useState<ScenarioFormValues>(EMPTY_FORM);
    const [error, setError] = useState<string | null>(null);

    function handleChange(key: keyof ScenarioFormValues, value: string) {
        setForm((prev) => ({ ...prev, [key]: value }));
        setError(null);
    }

    function handleSubmit() {
        if (!hasAnyValue(form)) {
            setError("Provide at least one override value before running the scenario.");
            return;
        }

        const overrides = parseOverrides(form);

        if (Object.keys(overrides).length === 0) {
            setError("One or more values are out of range. Check inputs and try again.");
            return;
        }

        onRunScenario(overrides);
        setOpen(false);
        setForm(EMPTY_FORM);
        setError(null);
    }

    function handleOpenChange(next: boolean) {
        setOpen(next);
        if (!next) {
            setForm(EMPTY_FORM);
            setError(null);
        }
    }

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            {/* ── Trigger ─────────────────────────────────────────────────────── */}
            <DialogTrigger asChild>
                <button
                    disabled={loading}
                    className="inline-flex items-center gap-2 rounded-lg border border-indigo-700/50 bg-indigo-950/60 px-4 py-2 text-sm font-medium text-indigo-300 transition-colors hover:bg-indigo-900/60 hover:border-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                        <path d="M10 3.75a2 2 0 1 0-4 0 2 2 0 0 0 4 0ZM17.25 4.5a.75.75 0 0 0 0-1.5h-5.5a.75.75 0 0 0 0 1.5h5.5ZM5 3.75a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1 0-1.5h1.5a.75.75 0 0 1 .75.75ZM4.25 17a.75.75 0 0 0 0-1.5h-1.5a.75.75 0 0 0 0 1.5h1.5ZM17.25 17a.75.75 0 0 0 0-1.5h-5.5a.75.75 0 0 0 0 1.5h5.5ZM9 10a.75.75 0 0 1-.75.75h-6.5a.75.75 0 0 1 0-1.5h6.5A.75.75 0 0 1 9 10ZM17.25 10.75a.75.75 0 0 0 0-1.5h-1.5a.75.75 0 0 0 0 1.5h1.5ZM14 10a2 2 0 1 0-4 0 2 2 0 0 0 4 0ZM10 16.25a2 2 0 1 0-4 0 2 2 0 0 0 4 0Z" />
                    </svg>
                    Simulate Scenario
                </button>
            </DialogTrigger>

            {/* ── Dialog ──────────────────────────────────────────────────────── */}
            <DialogContent className="rounded-2xl border-neutral-800 bg-neutral-900 text-neutral-100 sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="text-lg font-semibold text-neutral-50">
                        Scenario Simulator
                    </DialogTitle>
                    <DialogDescription className="text-sm text-neutral-400">
                        Override specific inputs to model a different supply chain scenario.
                        Leave fields blank to use the current base values.
                    </DialogDescription>
                </DialogHeader>

                {/* ── Fields ────────────────────────────────────────────────────── */}
                <div className="flex flex-col gap-5 py-2">
                    {FIELDS.map(({ key, label, description, placeholder, min, max, step }) => (
                        <div key={key} className="flex flex-col gap-1.5">
                            <Label
                                htmlFor={key}
                                className="text-xs font-semibold uppercase tracking-widest text-neutral-400"
                            >
                                {label}
                            </Label>
                            <Input
                                id={key}
                                type="number"
                                min={min}
                                max={max}
                                step={step}
                                placeholder={placeholder}
                                value={form[key]}
                                onChange={(e) => handleChange(key, e.target.value)}
                                className="border-neutral-700 bg-neutral-800 text-neutral-100 placeholder:text-neutral-500 focus-visible:ring-indigo-500/50 focus-visible:border-indigo-600"
                            />
                            <p className="text-xs text-neutral-500">{description}</p>
                        </div>
                    ))}

                    {/* Inline validation error */}
                    {error && (
                        <p className="rounded-lg border border-red-800/50 bg-red-950/30 px-3 py-2 text-xs text-red-400">
                            {error}
                        </p>
                    )}
                </div>

                {/* ── Footer ────────────────────────────────────────────────────── */}
                <DialogFooter className="gap-2 sm:gap-2">
                    <DialogClose asChild>
                        <button className="inline-flex h-9 items-center justify-center rounded-lg border border-neutral-700 bg-neutral-800 px-4 text-sm font-medium text-neutral-300 transition-colors hover:bg-neutral-700">
                            Cancel
                        </button>
                    </DialogClose>
                    <button
                        onClick={handleSubmit}
                        className="inline-flex h-9 items-center justify-center rounded-lg bg-indigo-600 px-4 text-sm font-medium text-white transition-colors hover:bg-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-500/60"
                    >
                        Run Scenario
                    </button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
