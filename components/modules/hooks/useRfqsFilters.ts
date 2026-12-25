'use client';

import { useFilters } from './useFilters';
import { getCorrectNumber } from '@/components/shared/lib/getCorrectNumber';
import {
    useRouter,
    usePathname,
    useSearchParams
} from 'next/navigation';

import type { RfqsFilters } from '../types/rfqs.types';
import { RfqsSupplierFilters } from '../types/rfqs.supplier.types';


export function useRfqsFilters() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const result = useFilters<RfqsFilters>({
        resetPage: true,

        parse: params => ({
            per_page: getCorrectNumber(params.get('per_page'), 10),
            page: getCorrectNumber(params.get('page'), 1),
            q: params.get('q') ?? '',
            sort: params.get('sort') ?? '',

            status: params.getAll('status'),
            object_id: params.getAll('object_id').map(Number),
            category_id: params.getAll('category_id').map(Number),
            responsible_id: params.getAll('responsible_id').map(Number),

            created_from: params.get('created_from') ?? '',
            created_to: params.get('created_to') ?? '',

            search_by: params.get('search_by') === 'number'
                ? 'number'
                : 'title'
        })
    });

    function setFilter<K extends keyof RfqsFilters>(
        key: K,
        value: RfqsFilters[K]
    ) {
        const params = new URLSearchParams(
            searchParams.toString()
        );

        params.delete(key);

        if (Array.isArray(value)) {
            value.forEach(item => {
                params.append(key, String(item));
            });
        } else if (value !== '') {
            params.set(key, String(value));
        }

        if (key !== 'page') {
            params.delete('page');
        }

        const query = params.toString();

        router.replace(
            query ? `${pathname}?${query}` : pathname,
            { scroll: false }
        );
    }


    function resetFilter(...keys: (keyof RfqsFilters)[]) {
        const params = new URLSearchParams(
            searchParams.toString()
        );

        keys.forEach(key => params.delete(key));

        params.delete('page');

        const query = params.toString();

        router.replace(
            query ? `${pathname}?${query}` : pathname,
            { scroll: false }
        );
    }
    return {
        ...result,
        setFilter,
        resetFilter
    };
}

export function useRfqsSuppliersFilters() {
    return useFilters<RfqsSupplierFilters>({
        resetPage: true,
        parse: params => ({
            per_page: Number(params.get('per_page')) || 10,
            page: Number(params.get('page')) || 1,
            tab: params.get('tab') ?? '',
            sort: params.get('sort') ?? '',
            object_id: params.getAll('object_id').map(Number),
            category_id: params.getAll('category_id').map(Number),
            city: params.getAll('city'),
            status: params.getAll('status'),
            participation: params.get('participation') ?? '',
            favorites:  params.get('favorites') === '1',
            created_from: params.get('created_from') ?? '',
            created_to: params.get('created_to') ?? '',
            search_by: params.get('search_by') ?? '',
            q: params.get('q')?? '',
        })
    });
}