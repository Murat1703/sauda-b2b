'use client';

import { useEffect } from 'react';
import { countersApi } from '@/api/counters.api';
import { useAuthStore } from '@/stores/useAuthStore';
import { useCountersStore } from '@/stores/useCounterStore';

export function useCounters() {
    const accessToken = useAuthStore(state => state.accessToken);
    const hasHydrated = useAuthStore(state => state.hasHydrated);

    const setCounters = useCountersStore(
        state => state.setCounters
    );

    const resetCounters = useCountersStore(
        state => state.resetCounters
    );

    useEffect(() => {
        resetCounters();

        if (!hasHydrated || !accessToken) return;

        const controller = new AbortController();

        const fetchCounters = async () => {
            try {
                const data = await countersApi.getCounters(
                    controller.signal
                );

                if (!controller.signal.aborted) {
                    setCounters(data);
                }

            } catch (error) {
                if (!controller.signal.aborted) {
                    console.error(error);
                }
            }
        };

        fetchCounters();

        return () => {
            controller.abort();
            resetCounters();
        };

    }, [
        hasHydrated,
        accessToken,
        setCounters,
        resetCounters
    ]);
}