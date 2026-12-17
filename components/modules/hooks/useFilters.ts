'use client';

import {
    useRouter,
    usePathname,
    useSearchParams
} from 'next/navigation';

type Options<T> = {
    parse: (params: URLSearchParams) => T;
    resetPage?: boolean;
};

export function useFilters<T extends object>({
    parse,
    resetPage = false
}: Options<T>) {

    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const filters = parse(
        new URLSearchParams(searchParams.toString())
    );

    function updateUrl(params: URLSearchParams) {
        const query = params.toString();

        if (query === searchParams.toString()) return;

        router.replace(
            query ? `${pathname}?${query}` : pathname,
            { scroll: false }
        );
    }

    function setFilters(values: Partial<T>) {
        const params = new URLSearchParams(
            searchParams.toString()
        );

        if (resetPage && !('page' in values)) {
            params.delete('page');
        }

        Object.entries(values).forEach(([key, value]) => {
            params.delete(key);

            if (
                value == null ||
                value === '' ||
                value === false
            ) {
                return;
            }

            if (Array.isArray(value)) {
                value.forEach(item => {
                    params.append(key, String(item));
                });
            } else {
                params.set(
                    key,
                    value === true ? '1' : String(value)
                );
            }
        });

        updateUrl(params);
    }

    function setFilter<K extends keyof T>(
        key: K,
        value: T[K]
    ) {
        const values: Partial<T> = {};

        values[key] = value;

        setFilters(values);
    }

    function resetFilters() {
        const params = new URLSearchParams(
            searchParams.toString()
        );

        Object.keys(filters).forEach(key => {
            params.delete(key);
        });

        updateUrl(params);
    }

    return {
        filters,
        setFilter,
        setFilters,
        resetFilters
    };
}