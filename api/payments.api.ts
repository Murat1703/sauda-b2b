import { api } from '@/components/shared/api/client';
import type{ PaymentItem, GetPaymentItemResponse, PaymentsParams, PaymentsResponse, PaymentItemResponse, PaymentSummaryResponse } from '@/components/modules/types/payments.types';

export const paymentsApi = {

    async getPayments(signal?: AbortSignal, params?:PaymentsParams){
        const response = await api.get<PaymentsResponse>(
            `/procurement/payments`,
            {signal, params}
        );
        return response.data;
    },

    async getPaymentSummary(signal?:AbortSignal){
        const response = await api.get<PaymentSummaryResponse>(
            `/procurement/payments/summary`,
            {signal}
        );
        return response.data;
    },

    async getPaymentItem(id:number, signal?: AbortSignal){
        const response = await api.get<PaymentItemResponse>(
            `/procurement/payments/${id}`,
            {signal }
        );
        return response.data;
    },

    async confirmPayment(id:number, signal?: AbortSignal){
        const response = await api.post(
            `/procurement/payments/${id}/confirm-invoice`,
            {signal }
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
