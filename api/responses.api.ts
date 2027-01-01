import { api } from '@/components/shared/api/client';
import { CancelResponse, ResponsesResponse, SupplierResponseItemContenRes, SupplierResponseParams, SupplierResponsesResponse } from '@/components/modules/types/responses.types';
import { SupplierResponses } from '@/app/(dashboard)/suppliers/supplier.responses.type';


export const responsesApi = {
    async getResponseItem(id: number, signal?: AbortSignal){
        const response = await api.get<ResponsesResponse>(
            `procurement/responses/${id}`,
            {signal}
        );
        return response.data;
    },

    async rejectResponse(id:number, text:CancelResponse, signal?: AbortSignal){
        const response = await api.post(
            `procurement/responses/${id}/reject`,
            text, {signal}
        );
        return response.data;
    },


    async getSupplierResponses(params:SupplierResponseParams, signal?:AbortSignal){
        const response = await api.get<SupplierResponsesResponse>(
            `procurement/supplier/responses/`,
            {params, signal}
        );
        return response.data;
    },

    async getSupplierResponseItem(id:number, signal?:AbortSignal){
        const response = await api.get<SupplierResponseItemContenRes>(
            `procurement/supplier/responses/${id}`,
            {signal}
        );
        return response.data;
    }

};