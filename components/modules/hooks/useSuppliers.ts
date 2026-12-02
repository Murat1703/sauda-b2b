// 'use client';

// import { useEffect, useState } from 'react';
// import { suppliersApi } from '@/api/suppliers.api';
// import type { SupplierFilter, SuppliersResponse, SupplierFilters } from '@/app/(dashboard)/suppliers/suppliers.types';


// export function useSuppliers(tab: SupplierFilter, filters: SupplierFilters) {
//     const [data, setData] = useState<SuppliersResponse | null>(null);
//     const [isLoading, setIsLoading] = useState(true);
//     const [error, setError] = useState('');

//     useEffect(() => {
//         const controller = new AbortController();

//         const fetchSuppliers = async () => {
//             setIsLoading(true);
//             setError('');

//             try {
//                 const response = await suppliersApi.getSuppliers({
//                     tab,
//                     page: 1,
//                     filters,
//                     signal: controller.signal,
//                 });

//                 if (!controller.signal.aborted) {
//                     setData(response);
//                 }
//             } catch (err) {
//                 if (!controller.signal.aborted) {
//                     setError(
//                         err instanceof Error
//                             ? err.message
//                             : 'Ошибка загрузки поставщиков'
//                     );
//                 }
//             } finally {
//                 if (!controller.signal.aborted) {
//                     setIsLoading(false);
//                 }
//             }
//         };

//         fetchSuppliers();

//         return () => controller.abort();
//     }, [tab, filters.recommended, filters.category_id, filters.region_id]);

//     return { data, isLoading, error };
// }

'use client';

import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { suppliersApi } from '@/api/suppliers.api';
import type {  GetSuppliersParams } from '@/app/(dashboard)/suppliers/suppliers.types';


export function useSuppliers(
    params: GetSuppliersParams = {}
) {
    const queryClient = useQueryClient();

    const suppliers = useQuery({
        queryKey: ['suppliers', params],

        queryFn: ({ signal }) =>
            suppliersApi.getSuppliers(params, signal),

        staleTime: 30_000,
    });

    const addFavorite = useMutation({
        mutationFn: (id: number) =>
            suppliersApi.addSupplierToFavorite(id),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['suppliers'],
            });
        },
    });

    const removeFavorite = useMutation({
        mutationFn: (id: number) =>
            suppliersApi.deleteSuppliersFromFavorite(id),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['suppliers'],
            });
        },
    });

    return {
        suppliers,
        addFavorite,
        removeFavorite,
    };
}


// 'use client';

// import { useQuery } from '@tanstack/react-query';
// import { suppliersApi } from '@/api/suppliers.api';
// import { queryKeys } from '@/components/shared/lib/queryKeys';

// import type {
//     SupplierFilter,
//     SupplierFilters,
// } from '@/app/(dashboard)/suppliers/suppliers.types';

// export function useSuppliers(
//     tab: SupplierFilter,
//     filters: SupplierFilters,
//     page = 1
// ) {
//     return useQuery({
//         queryKey: queryKeys.suppliers.list(
//             tab,
//             filters,
//             page
//         ),

//         queryFn: ({ signal }) =>
//             suppliersApi.getSuppliers({
//                 tab,
//                 filters,
//                 page,
//                 signal,
//             }),

//         staleTime: 60_000,
//     });
// }