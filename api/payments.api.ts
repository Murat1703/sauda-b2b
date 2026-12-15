import { api } from '@/components/shared/api/client';
import type{ PaymentsParams, PaymentsResponse } from '@/components/modules/types/payments.types';

export const paymentsApi = {

    async getPayments(signal?: AbortSignal, params?:PaymentsParams){
        const response = await api.get<PaymentsResponse>(
            `/procurement/payments`,
            {signal, params}
        );
        return response.data;
    },
    // async addObject(params:AddObjectParams) {
    //     const response = await api.patch(
    //         `/procurement/company/objects`,
    //         params
    //     );
    //     return response.data;
    // },
    // async editObject(id:number, params:AddObjectParams) {
    //     const response = await api.patch(
    //         `/procurement/company/objects/${id}`,
    //         params
    //     );
    //     return response.data;
    // },
    // async getObjectMembers(id:number, signal?: AbortSignal){
    //     const response = await api.get<ObjectMemberResponse>(
    //         `/procurement/company/objects/${id}/members`,
    //         {signal}
    //     );
    //     return response.data;
    // },


}
