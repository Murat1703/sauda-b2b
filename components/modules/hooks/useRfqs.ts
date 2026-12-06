'use client';

import { useQuery } from '@tanstack/react-query';
import { rfqsApi } from '@/api/rfqs.api';
import type { RfqsParams } from '../types/rfqs.types';

export function useRfqs(
    params: RfqsParams = {},
    id?: number | null
) {
    const rfqs = useQuery({
        queryKey: ['rfqs', 'list', params],

        queryFn: ({ signal }) =>
            rfqsApi.getRfqs(params, signal),

        staleTime: 30_000,
    });

    const rfqsItem = useQuery({
        queryKey: ['rfqs', 'detail', id],

        queryFn: ({ signal }) => {
            if (id == null) {
                throw new Error('Не указан ID заявки');
            }

            return rfqsApi.getRfqItem(id, signal);
        },

        enabled: id != null,

        staleTime: 60_000,
    });

    return {
        rfqs,
        rfqsItem,
    };
}