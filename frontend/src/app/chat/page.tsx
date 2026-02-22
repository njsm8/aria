"use client";

import { useState, useRef } from "react";
import DashboardTemplate from "@/components/templates/DashboardTemplate";
import { Card, CardContent, CardHeader, CardDescription } from "@/components/ui/card";

interface Message {
    role: "user" | "assistant";
    content: string;
}

const SUGGESTED_PROMPTS = [
    "What does a high supplier risk score mean?",
    "How is the stockout timeline calculated?",
    "When should I switch to an alternate supplier?",
    "What inputs affect the demand forecast?",
];

/**
 * Chat page — Client Component.
 * Conversational interface for supply chain Q&A.
 * Backend /chat endpoint to be implemented.
 */
export default function ChatPage() {
    const [messages, setMessages] = useState<Message[]>([
        {
            role: "assistant",
            content:
                "Hello! I'm your SMART-SCM assistant. Ask me anything about your supply chain analysis — risk scores, forecast methodology, stockout timelines, or supplier switching decisions.",
        },
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    function handleSuggest(prompt: string) {
        setInput(prompt);
        inputRef.current?.focus();
    }

    async function handleSend() {
        const text = input.trim();
        if (!text || loading) return;

        setMessages((prev) => [...prev, { role: "user", content: text }]);
        setInput("");
        setLoading(true);

        // Placeholder — replace with actual /api/v1/chat POST once backend endpoint exists
        await new Promise((r) => setTimeout(r, 800));
        setMessages((prev) => [
            ...prev,
            {
                role: "assistant",
                content:
                    "The chat endpoint is not yet connected. This page is scaffolded and ready for backend integration at POST /api/v1/chat.",
            },
        ]);
        setLoading(false);
    }

    return (
        <DashboardTemplate
            title="Supply Chain Chat"
            subtitle="Ask questions about your analysis results in natural language"
        >
            {/* Chat window — spans full width */}
            <div className="sm:col-span-2 xl:col-span-3 2xl:col-span-4 flex flex-col gap-4">
                {/* Suggested prompts */}
                <div className="flex flex-wrap gap-2">
                    {SUGGESTED_PROMPTS.map((p) => (
                        <button
                            key={p}
                            onClick={() => handleSuggest(p)}
                            className="rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-1.5 text-xs text-neutral-400 transition-colors hover:border-indigo-700/50 hover:text-indigo-300"
                        >
                            {p}
                        </button>
                    ))}
                </div>

                {/* Message thread */}
                <Card className="rounded-2xl border-neutral-800 bg-neutral-900 shadow-sm min-h-[400px] gap-0">
                    <CardHeader className="pb-2 border-b border-neutral-800">
                        <CardDescription className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                            Conversation
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="pt-4 flex flex-col gap-4 overflow-y-auto max-h-[420px]">
                        {messages.map((m, i) => (
                            <div
                                key={i}
                                className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}
                            >
                                <span
                                    className={`h-7 w-7 shrink-0 rounded-full flex items-center justify-center text-xs font-bold ${m.role === "assistant"
                                            ? "bg-indigo-900 text-indigo-300"
                                            : "bg-neutral-700 text-neutral-300"
                                        }`}
                                >
                                    {m.role === "assistant" ? "AI" : "Y"}
                                </span>
                                <p
                                    className={`max-w-xl rounded-xl px-4 py-2.5 text-sm leading-relaxed ${m.role === "assistant"
                                            ? "bg-neutral-800 text-neutral-200"
                                            : "bg-indigo-900/50 text-indigo-100"
                                        }`}
                                >
                                    {m.content}
                                </p>
                            </div>
                        ))}
                        {loading && (
                            <div className="flex gap-3">
                                <span className="h-7 w-7 shrink-0 rounded-full flex items-center justify-center text-xs font-bold bg-indigo-900 text-indigo-300">
                                    AI
                                </span>
                                <div className="flex items-center gap-1.5 rounded-xl bg-neutral-800 px-4 py-3">
                                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:0ms]" />
                                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:150ms]" />
                                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:300ms]" />
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Input row */}
                <div className="flex gap-2">
                    <input
                        ref={inputRef}
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSend()}
                        placeholder="Ask about your supply chain analysis…"
                        className="flex-1 rounded-xl border border-neutral-700 bg-neutral-800 px-4 py-3 text-sm text-neutral-100 placeholder:text-neutral-500 outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600/40 transition-colors"
                    />
                    <button
                        onClick={handleSend}
                        disabled={!input.trim() || loading}
                        className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        Send
                    </button>
                </div>
            </div>
        </DashboardTemplate>
    );
}
