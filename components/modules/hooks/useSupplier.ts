import { useQuery } from '@tanstack/react-query';
import { suppliersApi } from '@/api/suppliers.api';

export function useSupplier(id: number | null) {
    return useQuery({
        queryKey: ['supplier', id],

        queryFn: ({ signal }) =>
            suppliersApi.getSupplier(id!, signal),

        enabled: id !== null,

        staleTime: 60_000
    });
}