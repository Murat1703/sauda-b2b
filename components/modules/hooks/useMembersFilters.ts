'use client';
import { MembersFilters } from '../types/members.types';
import { useFilters } from './useFilters';

export function useMembersFilters() {
    return useFilters<MembersFilters>({
        resetPage: true,
        parse: params => ({
            per_page: Number(params.get('per_page')) || 10,
            page: Number(params.get('page')) || 1,
            sort: params.get('sort') ?? '',
            role: params.getAll('role'),
            object_id: params.getAll('object_id').map(Number),
            status: params.getAll('status'),
            created_from: params.get('created_from') ?? '',
            q: params.get('q')?? '',
        })
    });
}