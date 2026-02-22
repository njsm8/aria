import { useState, useEffect } from "react";
import { fetchTrends, ExpectedTrendsData, ApiError } from "@/services/api";

export function useTrends() {
    const [data, setData] = useState<ExpectedTrendsData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        let mounted = true;

        async function load() {
            try {
                setLoading(true);
                const result = await fetchTrends();
                if (mounted) setData(result);
            } catch (err) {
                if (mounted) {
                    setError(err instanceof Error ? err : new Error("Unknown error"));
                }
            } finally {
                if (mounted) setLoading(false);
            }
        }

        load();

        return () => { mounted = false; };
    }, []);

    return { data, loading, error };
}
