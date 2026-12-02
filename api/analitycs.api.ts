import { api } from "@/components/shared/api/client";
import type { AnalyticsResponse } from "@/components/modules/types/analytics.types";

export type AnalyticsParams = {
    period?: string;
    from?: string;
    to?: string;
    object_id?: number[],
};

export const analyticsApi = {
    async getAnalytics(
        params?:AnalyticsParams, 
        signal?: AbortSignal
    ) {
        const { data } = await api.get<AnalyticsResponse>(
            '/procurement/analytics',
            { 
                params,
                signal
            }
        );
        return data;
    },
    async getAnalyticsExport(
        params?:AnalyticsParams, 
        signal?: AbortSignal
    ) {
        const { data } = await api.get<Blob>(
            '/procurement/analytics/export',
            { 
                params,
                signal, 
                responseType: 'blob'
            }
        );
        return data;
    },
};