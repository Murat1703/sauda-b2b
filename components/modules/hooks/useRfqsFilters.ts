'use client';

import { useFilters } from './useFilters';
import { getCorrectNumber } from '@/components/shared/lib/getCorrectNumber';
import {
    useRouter,
    usePathname,
    useSearchParams
} from 'next/navigation';

import type { RfqsFilters } from '../types/rfqs.types';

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
            sort: params.get('sort') ?? 'newest',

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

//         category_id: searchParams
//             .getAll('category_id')
//             .map(Number)
//             .filter(id => Number.isInteger(id) && id > 0),

//         region_id: searchParams
//             .getAll('region_id')
//             .map(Number)
//             .filter(id => Number.isInteger(id) && id > 0),
//         search_by: searchParams.get('search_by') || null,
//         q: searchParams.get('q') || null
//     };

//     function setFilter<K extends keyof SupplierFilters>(
//         key: K,
//         value: SupplierFilters[K]
//     ) {
//         const params = new URLSearchParams(
//             searchParams.toString()
//         );

//         params.delete(key);

//         if (Array.isArray(value)) {
//             value.forEach(item => {
//                 params.append(key, String(item));
//             });
//         } else if (value !== null && value !== false) {
//             params.set(
//                 key,
//                 value === true ? '1' : String(value)
//             );
//         }

//         params.delete('page');

//         const query = params.toString();

//         router.replace(
//             query ? `${pathname}?${query}` : pathname,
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

//         const query = params.toString();

//         router.replace(
//             query ? `${pathname}?${query}` : pathname,
//             { scroll: false }
//         );
//     }

//     return {
//         filters,
//         setFilter,
//         resetFilters
//     };
// }