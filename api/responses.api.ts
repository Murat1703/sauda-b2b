import { api } from '@/components/shared/api/client';
import { ResponsesResponse } from '@/components/modules/types/responses.types';


export const responsesApi = {
    async getResponseItem(id: number, signal?: AbortSignal){
        const response = await api.get<ResponsesResponse>(
            `procurement/responses/${id}`,
            {signal}
        );
        return response.data;
    },

};