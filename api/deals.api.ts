import { api } from '@/components/shared/api/client';
import type { DealItemResponse, DealsListParams, DealsListResponse, DealDeliveriesTabResponse } from '@/components/modules/types/deals.types';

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
    }
}