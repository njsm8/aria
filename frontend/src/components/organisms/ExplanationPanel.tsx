import {
    Card,
    CardContent,
    CardHeader,
    CardDescription,
} from "@/components/ui/card";
import { AlertTriangle, Info, ShieldCheck, Zap } from "lucide-react";

// ── Props ─────────────────────────────────────────────────────────────────────

interface ExplanationPanelProps {
    explanation: string;
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function ExplanationPanel({ explanation }: ExplanationPanelProps) {
    const isFallback = explanation.startsWith("Fallback:");

    // Clean string and split into bullet points on sentences
    const cleanText = explanation.replace("Fallback: ", "");
    const bullets = cleanText
        .split(/(?<=\.)\s+/) // split on space immediately after a period
        .map(b => b.trim())
        .filter(b => b.length > 5);

    return (
        <Card className="rounded-2xl border-neutral-800 bg-neutral-900 shadow-sm gap-0">
            <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                        {!isFallback && (
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-60" />
                        )}
                        <span
                            className={`relative inline-flex h-2 w-2 rounded-full ${isFallback ? "bg-neutral-600" : "bg-indigo-500"}`}
                        />
                    </span>

                    <CardDescription className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                        What Does This Mean?
                    </CardDescription>

                    {isFallback && (
                        <span className="ml-auto rounded-md border border-neutral-700 bg-neutral-800 px-2 py-0.5 text-[10px] font-medium text-neutral-500">
                            AI offline
                        </span>
                    )}
                </div>
            </CardHeader>

            <CardContent className="pt-0">
                <div className="mb-4 h-px w-full bg-neutral-800/60" />
                <ul className="space-y-4">
                    {bullets.map((bullet, idx) => {
                        // Very rough heuristic to assign an icon to the bullet
                        const lower = bullet.toLowerCase();
                        let Icon = Info;
                        let colorClass = "text-neutral-500";

                        if (lower.includes("risk") || lower.includes("spoil") || lower.includes("delay")) {
                            Icon = AlertTriangle;
                            colorClass = "text-amber-500";
                        } else if (lower.includes("urgent") || lower.includes("critical") || lower.includes("immediate")) {
                            Icon = Zap;
                            colorClass = "text-red-500";
                        } else if (lower.includes("safe") || lower.includes("healthy") || lower.includes("good") || lower.includes("reliable")) {
                            Icon = ShieldCheck;
                            colorClass = "text-emerald-500";
                        }

                        return (
                            <li key={idx} className="flex items-start gap-3">
                                <span className={`mt-0.5 shrink-0 ${colorClass}`}>
                                    <Icon className="h-4 w-4" />
                                </span>
                                <span className={`text-sm leading-relaxed ${isFallback ? "text-neutral-400" : "text-neutral-300"}`}>
                                    {bullet}
                                </span>
                            </li>
                        );
                    })}
                </ul>
            </CardContent>
        </Card>
    );
}
