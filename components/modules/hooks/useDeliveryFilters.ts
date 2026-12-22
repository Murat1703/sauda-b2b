'use client';

import {
    useRouter,
    usePathname,
    useSearchParams
} from 'next/navigation';

import { DeliveryFilters } from '../types/deliveries.types';

export function useDeliveryFilters() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const filters: DeliveryFilters = {
        status: searchParams.getAll('status') || undefined,
        object_id: searchParams.getAll('object_id').map(Number) || undefined,
        date_from: searchParams.get('date_from'),
        date_to: searchParams.get('date_to')  ,
        q: searchParams.get('q')
    };

    function setFilter<K extends keyof DeliveryFilters>(
        key: K,
        value: DeliveryFilters[K]
    ) {
        const params = new URLSearchParams(
            searchParams.toString()
        );

        params.delete(key);

        if (Array.isArray(value)) {
            value.forEach(item => {
                params.append(key, String(item));
            });
        } 
        else if (value !== null && value !== '') {
            params.set(
                key,
                String(value)
            );
        }

        params.delete('page');

        const query = params.toString();

        router.replace(
            query ? `${pathname}?${query}` : pathname,
            { scroll: false }
        );
    }

    function resetFilter() {
        const params = new URLSearchParams(
            searchParams.toString()
        );

        params.delete('status');
        params.delete('object_id');
        params.delete('date_from');
        params.delete('date_to');

        const query = params.toString();

        router.replace(
            query ? `${pathname}?${query}` : pathname,
            { scroll: false }
        );
    }

    return {
        filters,
        setFilter,
        resetFilter
    };
}