'use client';

import { useQuery } from '@tanstack/react-query';
import { analyticsApi } from '@/api/analitycs.api';

export function useAnalytics() {

    const analytics = useQuery({
        queryKey: ['analytics'],

        queryFn: ({ signal }) =>
            analyticsApi.getAnalytics(signal),

        staleTime: 30_000,
    });

    return {
        analytics,
    };
}