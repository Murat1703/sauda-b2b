'use client';
import { DealsListFilters } from '../types/deals.types';
import { useFilters } from './useFilters';


export function useSupplierDealsFilters() {
    return useFilters<DealsListFilters>({
        resetPage: true,
        parse: params => ({
            per_page: Number(params.get('per_page')) || 10,
            page: Number(params.get('page')) || 1,
            sort: params.get('sort') ?? '',
            status: params.getAll('status'),
            supplier_id: params.getAll('supplier_id').map(Number),
            buyer_id: params.getAll('buyer_id').map(Number),
            object_id: params.getAll('object_id').map(Number),
            city: params.getAll('city'),
            created_from: params.get('created_from') ?? '',
            created_to: params.get('created_to') ?? '',
            q: params.get('q')?? '',
        })
    });
}