'use client';

import {
    useRouter,
    usePathname,
    useSearchParams
} from 'next/navigation';

import type { PaymentFilters } from '../types/payments.types';

export function usePaymentFilters() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const filters: PaymentFilters = {
        per_page: Number(searchParams.get('per_page')) || 10,
        page: Number(searchParams.get('page')) || 1,
        sort: searchParams.get('sort') || undefined,
        issued_from: searchParams.get('issued_from') || undefined,
        issued_to: searchParams.get('issued_to') || undefined,
        status: searchParams.getAll('status') || undefined,
        paid_at: searchParams.get('paid_at') || undefined,
        q: searchParams.get('q') || undefined
    };

    function setFilter<K extends keyof PaymentFilters>(
        key: K,
        value: PaymentFilters[K]
    ) {
        const params = new URLSearchParams(
            searchParams.toString()
        );

        params.delete(key);

        if (Array.isArray(value)) {
            value.forEach(item => {
                params.append(key, String(item));
            });
        } else if (value != null && value !== '') {
            params.set(key, String(value));
        }

        // Сбрасываем пагинацию при изменении фильтров
        if (key !== 'page') {
            params.delete('page');
        }

        const query = params.toString();

        router.replace(
            query ? `${pathname}?${query}` : pathname,
            { scroll: false }
        );
    }

    function resetFilters() {
        const params = new URLSearchParams(
            searchParams.toString()
        );

        params.delete('sort');
        params.delete('issued_from');
        params.delete('issued_to');
        params.delete('status');
        params.delete('paid_at');
        params.delete('q');
        params.delete('page');

        const query = params.toString();

        router.replace(
            query ? `${pathname}?${query}` : pathname,
            { scroll: false }
        );
    }

    return {
        filters,
        setFilter,
        resetFilters
    };
}