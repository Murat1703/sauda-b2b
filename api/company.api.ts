import { api } from '@/components/shared/api/client';

import { CompanyResponse } from '@/components/modules/types/company.types';
import { CompanyForm } from '@/app/(dashboard)/company/_components/CompanyPageContent/CompanyPageContent';

export const companyApi = {

    async getCompany(signal?:AbortSignal ){
        const response = await api.get<CompanyResponse>(
            `/procurement/company`,
            {signal}
        );
        return response.data;
    },
    async editCompany(params: CompanyForm ){
        const response = await api.patch(
            `/procurement/company`,
            params
        );
        return response.data;
    },

    // async getMember(id: number, signal?: AbortSignal){
    //     const response = await api.get<MemberItemResponse>(
    //         `/procurement/company/members/${id}`,
    //         {signal}
    //     );
    //     return response.data;
    // },
    // async addMember(params: MemberForm, signal?: AbortSignal){
    //     const response = await api.post(
    //         `/procurement/company/members`,
    //         params, {signal}
    //     );
    //     return response.data;
    // },
    // async editMember(id:number, params: MemberEditForm){
    //     const response = await api.patch(
    //         `/procurement/company/members/${id}`,
    //         params
    //     );
    //     return response.data;
    // },
}
