import { api } from '@/components/shared/api/client';
import { ApprovalsParams, ApprovalsResponse } from '@/components/modules/types/approvals.types';


export const approvalsApi = {
    async getApprovals(
        params?: ApprovalsParams ,
        signal?: AbortSignal,
    ) {

        const { data } = await api.get<ApprovalsResponse>(
            '/procurement/approvals',
            {
                params,
                signal,
            }
        );

        return data;
    },
};