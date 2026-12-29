'use client';
import { useFilters } from './useFilters';
import {
    useRouter,
    usePathname,
    useSearchParams
} from 'next/navigation';

import type { SupplierFilters } from
    '@/app/(dashboard)/suppliers/suppliers.types';

// export function useSupplierFilters() {
//     const router = useRouter();
//     const pathname = usePathname();
//     const searchParams = useSearchParams();

//     const filters: SupplierFilters = {
//         worked_with: searchParams.get('worked_with') === '1',

//         category_id: searchParams
//             .getAll('category_id')
//             .map(Number)
//             .filter(id => Number.isInteger(id) && id > 0),

//         region_id: searchParams
//             .getAll('region_id')
//             .map(Number)
//             .filter(id => Number.isInteger(id) && id > 0),
//         search_by: searchParams.get('search_by') ?? '',
//         q: searchParams.get('q')?? ''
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

//         params.delete('worked_with');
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


export function useSupplierFilters() {
    return useFilters<SupplierFilters>({
        resetPage: true,
        parse: params => ({
            per_page: Number(params.get('per_page')) || 10,
            page: Number(params.get('page')) || 1,
            worked_with: params.get('worked_with') === '1' ? 1 : 0,
            category_id: params.getAll('category_id').map(Number),
            region_id: params.getAll('region_id').map(Number),
            search_by: params.get('search_by') ?? '',
            q: params.get('q')?? '',
        })
    });
}