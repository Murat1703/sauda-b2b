'use client';

import { useQuery } from '@tanstack/react-query';
import { analyticsApi } from '@/api/analitycs.api';
import type { AnalyticsParams } from '@/api/analitycs.api';

export function useAnalytics(params: AnalyticsParams = {period :'all'}) {

    const analytics = useQuery({
        queryKey: ['analytics', params],

        queryFn: ({ signal }) =>
            analyticsApi.getAnalytics(params, signal),

        staleTime: 30_000,
    });

    return {
        analytics,
    };
}