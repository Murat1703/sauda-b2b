import { api } from '@/components/shared/api/client';
import type { RfqsParams, RfqsResponse, RfqsViewsParams, RfqsViewsResponse, RfqsResponseTabResponse, RfqItemComparisonResponse, RfqsItemResponse, RfqItemDealsResponse } from '@/components/modules/types/rfqs.types';
import type { RfqsDraft } from '@/components/modules/types/rfq-form.types';
import { RfqsSupplierParams, RfqsSupplierResponse, SupplierRfqItemResponse } from '@/components/modules/types/rfqs.supplier.types';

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
        const response = await api.get<RfqsItemResponse>(
            `/procurement/rfqs/${id}`,
            {signal}
        );
        return response.data;
    },
    async getRfqItemViews(id: number, signal?:AbortSignal, params?: RfqsViewsParams){
        const response = await api.get<RfqsViewsResponse>(
            `/procurement/rfqs/${id}/views`,
            {signal, params}
        );
        return response.data;
    },
    async getRfqItemResponses(id: number, signal?:AbortSignal){
        const response = await api.get<RfqsResponseTabResponse>(
            `/procurement/rfqs/${id}/responses`,
            {signal}
        );
        return response.data;
    },
    async getRfqItemComparison(id: number, signal?:AbortSignal){
        const response = await api.get<RfqItemComparisonResponse>(
            `/procurement/rfqs/${id}/comparison`,
            {signal}
        );
        return response.data;
    }, 
    async getRfqItemDeals(id:number, signal?:AbortSignal){
        const response = await api.get<RfqItemDealsResponse>(
            `/procurement/rfqs/${id}/deals`,
            {signal}
        );
        return response.data;

    },
    async postRfqs(body: RfqsDraft, signal?: AbortSignal){
        const response = await api.post<RfqItemComparisonResponse>(
            `/procurement/rfqs`,
            body, {signal}
        );
        return response.data;
    },
    async submitRfqs(body: RfqsDraft, id:number, signal?: AbortSignal){
        const response = await api.post<RfqItemComparisonResponse>(
            `/procurement/rfqs/${id}/submit`,
            body, {signal}
        );
        return response.data;
    },
    async editRfqs(body: Partial<RfqsDraft>, id:number, signal?: AbortSignal, ){
        const response = await api.patch(
            `/procurement/rfqs/${id}`,
            body, {signal}
        );
        return response.data;
    },
    async cancelRfqs(id:number, signal?: AbortSignal, ){
        const response = await api.post(
            `/procurement/rfqs/${id}/cancel`,
            {signal}
        );
        return response.data;
    },
    async downLoadRfqs(id:number, signal?: AbortSignal, ){
        const response = await api.get<Blob>(
            `/procurement/rfqs/${id}/documents.zip`,
            {
                signal,
                responseType: 'blob'
            }
        );

        return response.data;
    },
    async deleteDraftRfq(id:number, signal?: AbortSignal, ){
        const response = await api.delete(
            `/procurement/rfqs/${id}`,
            {signal}
        );
        return response.data;
    },
/////
    async getSupplierRfqs(params?: RfqsSupplierParams, signal?:AbortSignal){
        const response = await api.get<RfqsSupplierResponse>(
            `/procurement/supplier/rfqs`,
            {params, signal}
        );
        return response.data;
    }, 
    async getSupplierRfqsItem(id:number, signal?:AbortSignal){
        const response = await api.get<SupplierRfqItemResponse>(
            `/procurement/supplier/rfqs/${id}`,
            {signal}
        );
        return response.data;
    },
    async addFavoriteSupplierRfqs(id:number, signal?:AbortSignal){
        const response = await api.post(
            `/procurement/supplier/rfqs/${id}/favorite`,
            {signal}
        );
        return response.data;
    },
    async deleteFromFavoriteSupplierRfqs(id:number, signal?:AbortSignal){
        const response = await api.delete(
            `/procurement/supplier/rfqs/${id}/favorite`,
            {signal}
        );
        return response.data;
    }
};