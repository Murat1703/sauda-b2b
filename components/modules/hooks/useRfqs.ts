'use client';

import { useQuery } from '@tanstack/react-query';
import { rfqsApi } from '@/api/rfqs.api';
import type {
    RfqsParams,
    RfqsViewsParams
} from '../types/rfqs.types';

export function useRfqs(params: RfqsParams = {}) {
    const rfqs =  useQuery({
        queryKey: ['rfqs', 'list', params],

        queryFn: ({ signal }) =>
            rfqsApi.getRfqs(params, signal),

        staleTime: 30_000,
    });
    return {rfqs}
}

export function useRfqsItem(id?: number | null) {
    const rfqsItem =  useQuery({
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
    return {rfqsItem}
}

export function useRfqsItemViews(
    id?: number | null,
    params: RfqsViewsParams = {} 
) {
    const rfqsItemViews = useQuery({
        queryKey: ['rfqs', 'detail', id, 'views', params],

        queryFn: ({signal}) => {
            if (id == null) {
                throw new Error('Не указан ID заявки');
            }

            return rfqsApi.getRfqItemViews(id, signal, params);
        },

        enabled: id != null,
        staleTime: 60_000,
    });    

    return {rfqsItemViews}

}

export function useRfqsItemResonses(
    id?: number | null,
) {
    const rfqsItemResponses = useQuery({
        queryKey: ['rfqs', 'responses', id, 'responses'],

        queryFn: ({signal}) => {
            if (id == null) {
                throw new Error('Не указан ID заявки');
            }

            return rfqsApi.getRfqItemResponses(id, signal);
        },

        enabled: id != null,
        staleTime: 60_000,
    });    

    return {rfqsItemResponses}

}

export function useRfqsItemComparison(
    id?: number | null,
) {
    const rfqsItemComparison = useQuery({
        queryKey: ['rfqs', 'comparison', id, 'details'],

        queryFn: ({signal}) => {
            if (id == null) {
                throw new Error('Не указан ID заявки');
            }

            return rfqsApi.getRfqItemComparison(id, signal);
        },

        enabled: id != null,
        staleTime: 60_000,
    });    

    return {rfqsItemComparison}

}