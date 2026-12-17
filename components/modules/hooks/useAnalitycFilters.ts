'use client';

import {
    useRouter,
    usePathname,
    useSearchParams
} from 'next/navigation';

import type {
    AnalyticFilter,
    Period
} from '../types/analytics.types';

function isPeriod(value: string | null): value is Period {
    return value === 'all'
        || value === 'year'
        || value === 'month'
        || value === 'custom';
}

export function useAnalitycFilters() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const rawPeriod = searchParams.get('period');

    const filters: AnalyticFilter = {
        period: isPeriod(rawPeriod) ? rawPeriod : 'all',
        from: searchParams.get('from'),
        to: searchParams.get('to'),
    };

    function updateUrl(params: URLSearchParams) {
        const query = params.toString();

        router.replace(
            query ? `${pathname}?${query}` : pathname,
            { scroll: false }
        );
    }

    function setFilters(values: Partial<AnalyticFilter>) {
        const params = new URLSearchParams(
            searchParams.toString()
        );

        Object.entries(values).forEach(([key, value]) => {
            params.delete(key);

            if (value != null && value !== '') {
                params.set(key, String(value));
            }
        });

        updateUrl(params);
    }

    function setFilter<K extends keyof AnalyticFilter>(
        key: K,
        value: AnalyticFilter[K]
    ) {
        setFilters({ [key]: value });
    }

    function resetFilters() {
        const params = new URLSearchParams(
            searchParams.toString()
        );

        params.delete('period');
        params.delete('from');
        params.delete('to');

        updateUrl(params);
    }

    return {
        filters,
        setFilter,
        setFilters,
        resetFilters
    };
}