'use client';

import type { DocumentsFilters } from '../types/documents.types';
import { useFilters } from './useFilters';

export function useDocumentsFilters() {
    return useFilters<DocumentsFilters>({
        resetPage: true,

        parse: params => ({
            per_page: Number(params.get('per_page')) || 10,
            page: Number(params.get('page')) || 1,
            sort: params.get('sort') ?? '',
            type: params.getAll('type'),
            status: params.getAll('status'),
            supplier_id: params.getAll('supplier_id').map(Number),
            created_from: params.get('created_from')?? '',
            q: params.get('q')?? ''
        })
    });
}