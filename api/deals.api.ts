import { api } from '@/components/shared/api/client';
import type { DealItemResponse } from '@/components/modules/types/deals.types';

export const dealsApi = {
    async getDeal(id: number, signal?: AbortSignal){
        const response = await api.get<DealItemResponse>(
            `/procurement/deals/${id}`,
            {signal}
        );
        return response.data;
    },
}