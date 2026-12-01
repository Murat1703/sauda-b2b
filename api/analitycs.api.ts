import { api } from "@/components/shared/api/client";
import type { AnalyticsResponse } from "@/components/modules/types/analytics.types";


export const analyticsApi = {
    async getAnalytics(signal?: AbortSignal) {
        const { data } = await api.get<AnalyticsResponse>(
            '/procurement/analytics',
            { signal }
        );
        return data;
    },
};