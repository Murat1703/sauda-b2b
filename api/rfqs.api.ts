import { api } from '@/components/shared/api/client';
import type { RfqsParams, RfqsResponse, RfqsViewsParams, RfqsViewsResponse, RfqsResponseTabResponse, RfqItemComparisonResponse, RfqsItem, RfqsItemResponse } from '@/components/modules/types/rfqs.types';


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
    }

};