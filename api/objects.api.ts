import { api } from '@/components/shared/api/client';
import { ObjectsParams, ObjectsResponse , AddObjectParams, ObjectMemberResponse } from '@/components/modules/types/objects.type';

export const objectsApi = {

    async getObjects(signal?: AbortSignal, params?:ObjectsParams){
        const response = await api.get<ObjectsResponse>(
            `/procurement/company/objects`,
            {signal, params}
        );
        return response.data;
    },
    async getObject(id:number, signal?: AbortSignal) {
        const response = await api.get(
            `/procurement/company/objects/${id}`,{signal}
        );
        return response.data;
    },
    async addObject(params:AddObjectParams) {
        const response = await api.patch(
            `/procurement/company/objects`,
            params
        );
        return response.data;
    },
    async editObject(id:number, params:AddObjectParams) {
        const response = await api.patch(
            `/procurement/company/objects/${id}`,
            params
        );
        return response.data;
    },
    async getObjectMembers(id:number, signal?: AbortSignal){
        const response = await api.get<ObjectMemberResponse>(
            `/procurement/company/objects/${id}/members`,
            {signal}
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
