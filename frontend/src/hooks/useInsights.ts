import { useState, useCallback } from "react";
import { fetchInsights, ExpectedInsightsData } from "@/services/api";

export function useInsights() {
    const [data, setData] = useState<ExpectedInsightsData | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    const runInsights = useCallback(async (payload: any) => {
        setLoading(true);
        setError(null);
        try {
            const result = await fetchInsights(payload);
            setData(result);
        } catch (err) {
            setError(err instanceof Error ? err : new Error("Unknown error"));
        } finally {
            setLoading(false);
        }
    }, []);

    return { data, loading, error, runInsights };
}
