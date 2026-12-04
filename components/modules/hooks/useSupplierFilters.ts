// 'use client';

// import {
//     useRouter,
//     usePathname,
//     useSearchParams
// } from 'next/navigation';

// import type { SupplierFilters } from
//     '@/app/(dashboard)/suppliers/suppliers.types';

// export function useSupplierFilters() {
//     const router = useRouter();
//     const pathname = usePathname();
//     const searchParams = useSearchParams();

//     const filters: SupplierFilters = {
//         recommended: searchParams.get('recommended') === '1',

//         category_id: Number(
//             searchParams.get('category_id')
//         ) || null,

//         region_id: Number(
//             searchParams.get('region_id')
//         ) || null
//     };

//     function setFilter<K extends keyof SupplierFilters>(
//         key: K,
//         value: SupplierFilters[K]
//     ) {
//         const params = new URLSearchParams(
//             searchParams.toString()
//         );

//         if (value === null || value === false) {
//             params.delete(key);
//         } else {
//             params.set(
//                 key,
//                 value === true ? '1' : String(value)
//             );
//         }

//         params.delete('page');

//         router.replace(
//             `${pathname}?${params.toString()}`,
//             { scroll: false }
//         );
//     }

//     function resetFilters() {
//         const params = new URLSearchParams(
//             searchParams.toString()
//         );

//         params.delete('recommended');
//         params.delete('category_id');
//         params.delete('region_id');
//         params.delete('page');

//         router.replace(
//             `${pathname}?${params.toString()}`,
//             { scroll: false }
//         );
//     }

//     return {
//         filters,
//         setFilter,
//         resetFilters
//     };
// }

'use client';

import {
    useRouter,
    usePathname,
    useSearchParams
} from 'next/navigation';

import type { SupplierFilters } from
    '@/app/(dashboard)/suppliers/suppliers.types';

export function useSupplierFilters() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const filters: SupplierFilters = {
        recommended: searchParams.get('recommended') === '1',

        category_id: searchParams
            .getAll('category_id')
            .map(Number)
            .filter(id => Number.isInteger(id) && id > 0),

        region_id: searchParams
            .getAll('region_id')
            .map(Number)
            .filter(id => Number.isInteger(id) && id > 0),
        search_by: searchParams.get('search_by') || null,
        q: searchParams.get('q') || null
    };

    function setFilter<K extends keyof SupplierFilters>(
        key: K,
        value: SupplierFilters[K]
    ) {
        const params = new URLSearchParams(
            searchParams.toString()
        );

        params.delete(key);

        if (Array.isArray(value)) {
            value.forEach(item => {
                params.append(key, String(item));
            });
        } else if (value !== null && value !== false) {
            params.set(
                key,
                value === true ? '1' : String(value)
            );
        }

        params.delete('page');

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

        params.delete('recommended');
        params.delete('category_id');
        params.delete('region_id');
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