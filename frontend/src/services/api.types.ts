export interface ExpectedTrendItem {
    headline: string;
    summary: string;
    impact: "HIGH" | "MEDIUM" | "LOW";
    category: string;
}

export interface ExpectedTrendsData {
    trends: ExpectedTrendItem[];
}

export interface ExpectedInsightItem {
    entity_id: string;
    entity_name: string;
    entity_type: "Finished" | "Raw";
    urgency: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
    action_type: string;
    headline: string;
    detail: string;
    emoji: string;
}

export interface ExpectedInsightsData {
    insights: ExpectedInsightItem[];
}
