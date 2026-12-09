'use client'
import { useQuery } from "@tanstack/react-query";
import { ApprovalRejectReason, ApprovalsParams } from "../types/approvals.types";
import { approvalsApi } from "@/api/approvals.api";
import { useQueryClient, useMutation } from "@tanstack/react-query";

export function useApprovals(params?: ApprovalsParams ) {

    const queryClient = useQueryClient();

    const approvals =  useQuery({
        queryKey: ['approvals', 'list', params],

        queryFn: ({ signal }) =>
            approvalsApi.getApprovals(params, signal),

        staleTime: 30_000,
    });

    const rejectApproval = useMutation({

        mutationKey: ['approvals', 'reject'],

        mutationFn: ({rejectParams, id}:{rejectParams:ApprovalRejectReason, id:number}) =>
            approvalsApi.rejectApproval(rejectParams, id),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['approvals']
            });
        }
    });

    const approve = useMutation({

        mutationKey: ['approvals', 'approve'],

        mutationFn: ({id}:{id:number}) =>
            approvalsApi.approve(id),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['approvals']
            });
        }
    });

    return {approvals, rejectApproval, approve}
}