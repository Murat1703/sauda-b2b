import { api } from '@/components/shared/api/client';
import type { CountersResponse } from '@/components/modules/types/counter.types';

export const countersApi = {
    async getCounters(signal?: AbortSignal) {
        const { data } = await api.get<CountersResponse>(
            '/procurement/me/counters',
            { signal }
        );

        return data.counters;
    }
}