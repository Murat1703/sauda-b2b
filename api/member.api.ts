import { api } from '@/components/shared/api/client';
import { ObjectsParams, ObjectsResponse , AddObjectParams, ObjectMemberResponse } from '@/components/modules/types/objects.type';
import { MemberEditForm, MemberForm, MemberItemResponse, MemberParams, MembersResponse, MemberStatus } from '@/components/modules/types/members.types';

export const membersApi = {

    async getMembers(signal?:AbortSignal, params?:MemberParams ){
        const response = await api.get<MembersResponse>(
            `/procurement/company/members`,
            {params, signal}
        );
        return response.data;
    },

    async getMember(id: number, signal?: AbortSignal){
        const response = await api.get<MemberItemResponse>(
            `/procurement/company/members/${id}`,
            {signal}
        );
        return response.data;
    },
    async addMember(params: MemberForm, signal?: AbortSignal){
        const response = await api.post(
            `/procurement/company/members`,
            params, {signal}
        );
        return response.data;
    },
    async editMember(id:number, params: MemberEditForm){
        const response = await api.patch(
            `/procurement/company/members/${id}`,
            params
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
