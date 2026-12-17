'use client';

import { useFilters } from './useFilters';
import { getCorrectNumber } from '@/components/shared/lib/getCorrectNumber';

import type { RfqsFilters } from '../types/rfqs.types';

export function useRfqsFilters() {
    return useFilters<RfqsFilters>({
        resetPage: true,

        parse: params => ({
            per_page: getCorrectNumber(
                params.get('per_page'), 10
            ),

            page: getCorrectNumber(
                params.get('page'), 1
            ),

            q: params.get('q') ?? '',
        })
    });
}