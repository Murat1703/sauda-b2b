import { api } from '@/components/shared/api/client';
import { ApprovalRejectReason, ApprovalsParams, ApprovalsResponse } from '@/components/modules/types/approvals.types';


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
    async rejectApproval(params:ApprovalRejectReason, approvalId: number) {
        const response = await api.post(
            `/procurement/approvals/${approvalId}/reject`,
            params
        );
        return response.data;
    },
    async approve(approvalId: number) {
        const response = await api.post(
            `/procurement/approvals/${approvalId}/approve`,
        );
        return response.data;
    },
}
