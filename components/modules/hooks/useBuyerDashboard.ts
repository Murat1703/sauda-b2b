'use client';

import { useEffect, useState } from 'react';
import { dashboardApi } from '@/api/dashboard.api';
import { getApiError } from '@/components/shared/api/errrors';

import type { BuyerDashboardResponse } from '../types/dashboard.buyer.types';

export function useBuyerDashboard() {
    const [data, setData] =
        useState<BuyerDashboardResponse | null>(null);

    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const controller = new AbortController();

        const fetchDashboard = async () => {
            setIsLoading(true);
            setError('');

            try {
                const response =
                    await dashboardApi.getBuyerDashboard(
                        controller.signal
                    );

                if (!controller.signal.aborted) {
                    setData(response);
                }

            } catch (err) {
                if (!controller.signal.aborted) {
                    setError(getApiError(err));
                }

            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        };

        fetchDashboard();

        return () => controller.abort();
    }, []);

    return {
        data,
        isLoading,
        error
    };
}