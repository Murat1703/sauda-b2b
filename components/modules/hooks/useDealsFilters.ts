'use client';

import { useFilters } from './useFilters';
import { getCorrectNumber } from '@/components/shared/lib/getCorrectNumber';
import {
    useRouter,
    usePathname,
    useSearchParams
} from 'next/navigation';

import type { RfqsFilters } from '../types/rfqs.types';
import { DealsListFilters } from '../types/deals.types';

export function useDealsFilters() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const result = useFilters<DealsListFilters>({
        resetPage: true,

        parse: params => ({
            per_page: Number(params.get('per_page')) ?? 10,
            page: Number(params.get('per_page')) ?? 1,
            q: params.get('q') ?? '',
            sort: params.get('sort') ?? '',
            status: params.getAll('status'),
            supplier_id: params.getAll('supplier_id').map(Number),
            buyer_id: params.getAll('buyer_id').map(Number),
            object_id: params.getAll('object_id').map(Number),
            city: params.getAll('city'),
            created_from: params.get('created_from') ?? '',
            created_to: params.get('created_to') ?? '',

            search_by: params.get('search_by') === 'number'
                ? 'number'
                : 'title'
        })
    });

    function setFilter<K extends keyof DealsListFilters>(
        key: K,
        value: DealsListFilters[K]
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

        // if (key !== 'page') {
        //     params.delete('page');
        // }

        const query = params.toString();

        router.replace(
            query ? `${pathname}?${query}` : pathname,
            { scroll: false }
        );

    }

    function resetFilter(...keys: (keyof DealsListFilters)[]) {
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
