import { api } from '@/components/shared/api/client';
import type { DealItemResponse, DealsListParams, DealsListResponse, DealDeliveriesTabResponse, DealTabPaymentsResponse, DealTabDocumentsResponse } from '@/components/modules/types/deals.types';
import { DeliveriesParams, DeliveriesResponse } from '@/components/modules/types/deliveries.types';

export const deliveriesApi = {

    async getDeliveries(signal?: AbortSignal, params?:DeliveriesParams){
        const response = await api.get<DeliveriesResponse>(
            `/procurement/deliveries/`,
            {signal, params}
        );
        return response.data;
    },

    // async getDeal(id: number, signal?: AbortSignal){
    //     const response = await api.get<DealItemResponse>(
    //         `/procurement/deals/${id}`,
    //         {signal}
    //     );
    //     return response.data;
    // },

    // async getDealDeliveries(id: number, signal?: AbortSignal){
    //     const response = await api.get<DealDeliveriesTabResponse>(
    //         `/procurement/deals/${id}/deliveries`,
    //         {signal}
    //     );
    //     return response.data;
    // },

    // async getDealPayments(id: number, signal?: AbortSignal){
    //     const payment = await api.get<DealTabPaymentsResponse>(
    //         `/procurement/deals/${id}/payments`,
    //         {signal}
    //     );
    //     return payment.data;
    // },

    // async getDealDocuments(id: number, signal?: AbortSignal){
    //     const documents = await api.get<DealTabDocumentsResponse>(
    //         `/procurement/deals/${id}/documents`,
    //         {signal}
    //     );
    //     return documents.data;
    // }

}
