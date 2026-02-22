"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
    runAnalysis as apiRunAnalysis,
    AnalyzePayload,
    AnalyzeData,
    ApiError,
} from "@/services/api";

// ── State shape ───────────────────────────────────────────────────────────────

interface UseAnalyzeState {
    data: AnalyzeData | null;
    loading: boolean;
    error: ApiError | Error | null;
}

// ── Hook return shape ─────────────────────────────────────────────────────────

interface UseAnalyzeReturn extends UseAnalyzeState {
    /**
     * Run the analysis pipeline.
     * Accepts an optional payload override — merged with initialPayload.
     * If omitted, reruns with the original initialPayload.
     */
    runAnalysis: (payloadOverride?: Partial<AnalyzePayload>) => Promise<void>;
}

// ── Hook ──────────────────────────────────────────────────────────────────────

/**
 * useAnalyze
 *
 * Manages the full lifecycle of a supply chain analysis request:
 * - Automatically runs once on mount using initialPayload.
 * - Exposes runAnalysis() to trigger reruns with optional overrides.
 * - Tracks loading, data, and error state.
 * - No UI logic. Type-safe.
 *
 * @param initialPayload - Base payload sent on mount and used as default for reruns.
 */
export function useAnalyze(initialPayload: AnalyzePayload): UseAnalyzeReturn {
    const [state, setState] = useState<UseAnalyzeState>({
        data: null,
        loading: false,
        error: null,
    });

    // Keep a stable ref to initialPayload so the effect dependency doesn't
    // re-fire on every render if the caller passes an inline object literal.
    const initialPayloadRef = useRef<AnalyzePayload>(initialPayload);
    useEffect(() => {
        initialPayloadRef.current = initialPayload;
    }, [initialPayload]);

    const runAnalysis = useCallback(
        async (payloadOverride?: Partial<AnalyzePayload>): Promise<void> => {
            const resolvedPayload: AnalyzePayload = payloadOverride
                ? { ...initialPayloadRef.current, ...payloadOverride }
                : initialPayloadRef.current;

            setState({ data: null, loading: true, error: null });

            try {
                const data = await apiRunAnalysis(resolvedPayload);
                setState({ data, loading: false, error: null });
            } catch (err) {
                const error =
                    err instanceof ApiError || err instanceof Error
                        ? err
                        : new Error("Unknown error occurred.");
                setState({ data: null, loading: false, error });
            }
        },
        [] // stable — reads payload via ref
    );

    // Run once on mount with the initial payload
    useEffect(() => {
        runAnalysis();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return {
        data: state.data,
        loading: state.loading,
        error: state.error,
        runAnalysis,
    };
}
