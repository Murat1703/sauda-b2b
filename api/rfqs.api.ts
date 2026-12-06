import { api } from '@/components/shared/api/client';
import type { SuppliersResponse, GetSuppliersParams,SupplierFilters, SuppliersInvite, SupplierBlackListReasonParams } from '@/app/(dashboard)/suppliers/suppliers.types';

import type { RfqsParams, RfqsResponse, RfqsViewsParams } from '@/components/modules/types/rfqs.types';


export const rfqsApi = {
    async getRfqs(
        params?: RfqsParams ,
        signal?: AbortSignal,
    ) {

        const { data } = await api.get<RfqsResponse>(
            '/procurement/rfqs',
            {
                params,
                signal,
            }
        );

        return data;
    },
    async getRfqItem(id: number, signal?: AbortSignal){
        const response = await api.get(
            `/procurement/rfqs/${id}`,
            {signal}
        );
        return response.data;
    },
    async getRfqItemViews(id: number, signal?:AbortSignal, params?: RfqsViewsParams){
        const response = await api.get(
            `/procurement/rfqs/${id}/views`,
            {signal, params}
        );
        return response.data;
    },
    async getRfqItemResponses(id: number, signal?:AbortSignal){
        const response = await api.get(
            `/procurement/rfqs/${id}/responses`,
            {signal}
        );
        return response.data;
    }

};