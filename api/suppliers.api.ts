import { api } from '@/components/shared/api/client';
import { type SuppliersResponse, type GetSuppliersParams,type SupplierFilters, type SuppliersInvite, type SupplierBlackListReasonParams, SupplierInfo, SupplierResponse } from '@/app/(dashboard)/suppliers/suppliers.types';
import { cleanParams } from '@/components/shared/lib/cleanParams';


export const suppliersApi = {
    async getSuppliers(
        params: GetSuppliersParams,
        signal?: AbortSignal,
    ) {

        const { data } = await api.get<SuppliersResponse>(
            '/procurement/suppliers',
            {
                params : cleanParams(params),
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
    async addSupplierToBlackList(params:SupplierBlackListReasonParams,supplierId: number) {
        const response = await api.post(
            `/procurement/suppliers/${supplierId}/blacklist`,
            params
        );
        return response.data;
    },
    async deleteSupplierFromBlackList(id:number){
        const response = await api.delete(
            `/procurement/suppliers/${id}/blacklist`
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
        const response = await api.get<SupplierResponse>(
            `/procurement/suppliers/${supplierId}`,
            {signal}
        );
        return response.data;
    },
    async inviteSupplier(params:SuppliersInvite) {
        const response = await api.post(
            `/procurement/suppliers/invite`,params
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