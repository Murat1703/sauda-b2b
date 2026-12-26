import { api } from '@/components/shared/api/client';
import type { DealItemResponse, DealsListParams, DealsListResponse, DealDeliveriesTabResponse, DealTabPaymentsResponse, DealTabDocumentsResponse, SupplierDealsListResponse, SupplierDealsListParams } from '@/components/modules/types/deals.types';

export const dealsApi = {

    async getDeals(signal?: AbortSignal, params?:DealsListParams){
        const response = await api.get<DealsListResponse>(
            `/procurement/deals/`,
            {signal, params}
        );
        return response.data;
    },

    async getDeal(id: number, signal?: AbortSignal){
        const response = await api.get<DealItemResponse>(
            `/procurement/deals/${id}`,
            {signal}
        );
        return response.data;
    },

    async getDealDeliveries(id: number, signal?: AbortSignal){
        const response = await api.get<DealDeliveriesTabResponse>(
            `/procurement/deals/${id}/deliveries`,
            {signal}
        );
        return response.data;
    },

    async getDealPayments(id: number, signal?: AbortSignal){
        const payment = await api.get<DealTabPaymentsResponse>(
            `/procurement/deals/${id}/payments`,
            {signal}
        );
        return payment.data;
    },

    async getDealDocuments(id: number, signal?: AbortSignal){
        const documents = await api.get<DealTabDocumentsResponse>(
            `/procurement/deals/${id}/documents`,
            {signal}
        );
        return documents.data;
    },

    async getSupplierDeals(signal?: AbortSignal, params?:SupplierDealsListParams){
        const response = await api.get<SupplierDealsListResponse>(
            `/procurement/deals/`,
            {signal, params}
        );
        return response.data;
    },

}
