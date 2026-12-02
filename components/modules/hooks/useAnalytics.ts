'use client';

import { useQuery, useMutation } from '@tanstack/react-query';
import { analyticsApi } from '@/api/analitycs.api';
import type { AnalyticsParams } from '@/api/analitycs.api';

export function useAnalytics(params: AnalyticsParams = {period :'all'}) {

    const analytics = useQuery({
        queryKey: ['analytics', params],

        queryFn: ({ signal }) =>
            analyticsApi.getAnalytics(params, signal),

        staleTime: 30_000,
    });

    const analyticsExport = useMutation({
        mutationFn: () =>
            analyticsApi.getAnalyticsExport(params),

        onSuccess: (data) => {
            const url = URL.createObjectURL(data);

            const link = document.createElement('a');

            link.href = url;
            link.download = 'analytics.csv';

            document.body.appendChild(link);
            link.click();
            link.remove();

            URL.revokeObjectURL(url);
        },
    });

    return {
        analytics,
        analyticsExport
    };
}