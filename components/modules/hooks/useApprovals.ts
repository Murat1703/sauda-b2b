'use client'
import { useQuery } from "@tanstack/react-query";
import { ApprovalsParams } from "../types/approvals.types";
import { approvalsApi } from "@/api/approvals.api";

export function useApprovals(params: ApprovalsParams) {
    const approvals =  useQuery({
        queryKey: ['approvals', 'list', params],

        queryFn: ({ signal }) =>
            approvalsApi.getApprovals(params, signal),

        staleTime: 30_000,
    });
    return {approvals}
}