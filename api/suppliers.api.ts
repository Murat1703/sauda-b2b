import { api } from '@/components/shared/api/client';
import type { SupplierFilter, SuppliersResponse, SupplierFilters } from '@/app/(dashboard)/suppliers/suppliers.types';

type GetSuppliersParams = {
    tab?: SupplierFilter;
    page?: number;
    filters?: SupplierFilters;
    signal?: AbortSignal;
};

export const suppliersApi = {
    async getSuppliers({
        tab = 'all',
        page = 1,
        filters,
        signal,
    }: GetSuppliersParams = {}) {
        const { data } = await api.get<SuppliersResponse>(
            '/procurement/suppliers',
            {
                params: { 
                    tab, 
                    page,
                    recommended:
                        filters?.recommended ? 1 : undefined,

                    category_id:
                        filters?.category_id ?? undefined,

                    region_id:
                        filters?.region_id ?? undefined 
                },
                signal,
            }
        );
        return data;
    },
    async addSupplierToFavorite(supplierId: number) {
        const response = await api.post(
            `/procurement/suppliers/${supplierId}/favorite`
        );
        return response.data;
    },
    async deleteSuppliersFromFavorite(supplierId: number) {
        const response = await api.delete(
            `/procurement/suppliers/${supplierId}/favorite`
        );
        return response.data;
    },
    async getSupplier(supplierId: number, signal?: AbortSignal){
        const response = await api.get(
            `/procurement/suppliers/${supplierId}`,
            {signal}
        );
        return response.data;
    },
    async getSupplierResponses(supplierId: number, signal?: AbortSignal){
        const response = await api.get(
            `/procurement/suppliers/${supplierId}/responses`,
            {signal}
        );
        return response.data;
    },
    async getSupplierDeals(supplierId: number){
        const response = await api.get(
            `/procurement/suppliers/${supplierId}/deals`
        );
        return response.data;
    }
};