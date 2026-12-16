'use client';

import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '@/api/dashboard.api';

export function useBuyerDashboard (){

    const dashBoardBuyer =  useQuery({
        queryKey: ['dashboard'],

        queryFn: ({ signal }) =>
            dashboardApi.getBuyerDashboard(signal),

        staleTime: 30_000,
    });
    return {dashBoardBuyer}
}