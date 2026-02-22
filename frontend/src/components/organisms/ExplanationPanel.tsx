import {
    Card,
    CardContent,
    CardHeader,
    CardDescription,
} from "@/components/ui/card";

// ── Props ─────────────────────────────────────────────────────────────────────

interface ExplanationPanelProps {
    /** LLM-generated or deterministic fallback explanation from the backend. */
    explanation: string;
}

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * ExplanationPanel — Atomic Design: Organism
 *
 * Displays the business explanation string produced by the ExplanationAgent.
 * Purely presentational — no API calls, no logic, no computation.
 */
export default function ExplanationPanel({ explanation }: ExplanationPanelProps) {
    const isFallback = explanation.startsWith("Fallback:");

    return (
        <Card className="rounded-2xl border-neutral-800 bg-neutral-900 shadow-sm gap-0">
            <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                    {/* Animated pulse dot — signals this content came from an AI layer */}
                    <span className="relative flex h-2 w-2">
                        {!isFallback && (
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-60" />
                        )}
                        <span
                            className={`relative inline-flex h-2 w-2 rounded-full ${isFallback ? "bg-neutral-600" : "bg-indigo-500"
                                }`}
                        />
                    </span>

                    <CardDescription className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                        AI Explanation
                    </CardDescription>

                    {isFallback && (
                        <span className="ml-auto rounded-md border border-neutral-700 bg-neutral-800 px-2 py-0.5 text-[10px] font-medium text-neutral-500">
                            Offline
                        </span>
                    )}
                </div>
            </CardHeader>

            <CardContent className="pt-0">
                {/* Divider */}
                <div className="mb-4 h-px w-full bg-neutral-800/60" />

                {/* Explanation text */}
                <p
                    className={`text-sm leading-relaxed ${isFallback ? "text-neutral-500 italic" : "text-neutral-300"
                        }`}
                >
                    {explanation}
                </p>
            </CardContent>
        </Card>
    );
}
