'use client';

import { SupplierReposnseFilters } from '../types/responses.types';
import { useFilters } from './useFilters';

export function useSupplierResponsesFilter() {
    return useFilters<SupplierReposnseFilters>({
        resetPage: true,

        parse: params => ({
            per_page: Number(params.get('per_page')) || 10,
            page: Number(params.get('page')) || 1,
            tab: params.get('tab') === 'active' ? 'active': 'archived',
            type: params.getAll('type'),
            sort: params.get('sort')?? '',
            status: params.getAll('status'),
            rfq_status: params.getAll('rfq_status'),
            category_id: params.getAll('category_id').map(Number),
            city: params.getAll('created_from')?? '',
            q: params.get('q')?? ''
        })
    });
}