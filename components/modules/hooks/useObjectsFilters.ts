'use client';
import { ObjectsFilters } from '../types/objects.type';
import { useFilters } from './useFilters';

export function useObjectsFilters() {
    return useFilters<ObjectsFilters>({
        resetPage: true,

        parse: params => ({
            per_page: Number(params.get('per_page')) || 10,
            page: Number(params.get('page')) || 1,
            sort: params.get('sort') ?? '',
            type: params.getAll('type'),
            status: params.getAll('status'),
            created_from: params.get('created_from')?? '',
            q: params.get('q')?? '',
            only_mine: params.get('only_mine')  === '0',
        })
    });
}