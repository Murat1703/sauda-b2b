import { api } from '@/components/shared/api/client';
import { MemberEditForm, MemberForm, MemberItemResponse, MemberParams, MembersResponse,  } from '@/components/modules/types/members.types';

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
        const { objects, ...rest } = params;

        const response = await api.post(
            `/procurement/company/members`,
        {
            ...rest,
            object_ids: objects
        },
        {signal}
        );
        return response.data;
    },
    async editMember(id:number, params: MemberEditForm){
        const { objects, ...rest } = params;
        const response = await api.patch(
            `/procurement/company/members/${id}`,
            {
                ...rest,
                object_ids: objects
            }

        );
        return response.data;
    },
}
