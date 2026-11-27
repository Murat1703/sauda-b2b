import { api } from '@/components/shared/api/client';
import type { SupplierFilter, SuppliersResponse } from '@/app/(dashboard)/suppliers/suppliers.types';

type GetSuppliersParams = {
    tab?: SupplierFilter;
    page?: number;
    signal?: AbortSignal;
};

export const suppliersApi = {
    async getSuppliers({
        tab = 'all',
        page = 1,
        signal,
    }: GetSuppliersParams = {}) {
        const { data } = await api.get<SuppliersResponse>(
            '/procurement/suppliers',
            {
                params: { tab, page },
                signal,
            }
        );

        return data;
    },
};