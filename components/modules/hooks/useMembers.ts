'use client';

import { useQuery, useQueryClient, useMutation, keepPreviousData } from '@tanstack/react-query';
import { membersApi } from '@/api/member.api';
import type {  GetSuppliersParams, SupplierBlackListReasonParams, SuppliersInvite } from '@/app/(dashboard)/suppliers/suppliers.types';
import { MemberEditForm, MemberForm, MemberParams, MemberStatus } from '../types/members.types';

// export function useMembers(
//     id: number
// ) {
//     const queryClient = useQueryClient();

//     const members = useQuery({
//         queryKey: ['members', 'company', id],

//         queryFn: ({ signal }) =>
//             membersApi.getMembers(id,signal),

//         staleTime: 30_000,
//     });

//     // const supplier = useQuery({
//     //     queryKey: ['supplier', id],

//     //     queryFn: ({ signal }) => {
//     //         if (id === null) {
//     //             throw new Error('Не указан ID поставщика');
//     //         }

//     //         return suppliersApi.getSupplier(id, signal);
//     //     },

//     //     enabled: id !== null,

//     //     staleTime: 60_000,
//     // });

//     // const inviteSupplier = useMutation({

//     //     mutationKey: ['suppliers', 'invite'],

//     //     mutationFn: (params: SuppliersInvite) =>
//     //         suppliersApi.inviteSupplier(params),

//     //     onSuccess: async () => {
//     //         await queryClient.invalidateQueries({
//     //             queryKey: ['suppliers']
//     //         });
//     //     }
//     // });

//     // const blackListSupplier = useMutation({

//     //     mutationKey: ['suppliers', 'blacklist'],

//     //     mutationFn: ({params, id}: {
//     //         params: SupplierBlackListReasonParams;
//     //         id: number;
//     //     }) => 
//     //         suppliersApi.addSupplierToBlackList(params, id),

//     //     onSuccess: async () => {
//     //         await queryClient.invalidateQueries({
//     //             queryKey: ['suppliers']
//     //         });
//     //     }
//     // });

//     // const addFavorite = useMutation({
//     //     mutationFn: (id: number) =>
//     //         suppliersApi.addSupplierToFavorite(id),

//     //     onSuccess: async () => {
//     //         await queryClient.invalidateQueries({
//     //             queryKey: ['suppliers'],
//     //         });
//     //     },
//     // });

//     // const removeFavorite = useMutation({
//     //     mutationFn: (id: number) =>
//     //         suppliersApi.deleteSuppliersFromFavorite(id),

//     //     onSuccess: async () => {
//     //         await queryClient.invalidateQueries({
//     //             queryKey: ['suppliers'],
//     //         });
//     //     },
//     // });

//     return {
//         members
//     };
// }


export function useMembers (params?: MemberParams  ) {
    const members =  useQuery({
        queryKey: ['members', 'list', params],

        queryFn: ({ signal }) =>
            membersApi.getMembers(signal, params),

        placeholderData: keepPreviousData,
        staleTime: 30_000,
    });
    return {members}
}

export function useMemberItem(id?: number) {
    const memberItem = useQuery({
        queryKey: ['members', 'detail', id],

        queryFn: ({ signal }) => {
            if (id == null) {
                throw new Error('Не указан ID сотрудника');
            }

            return membersApi.getMember(id, signal);
        },

        enabled: id != null,

        staleTime: 30_000
    });

    return { memberItem };
}

export function useAddMemberItem () {
    const queryClient = useQueryClient();
    const addMember = useMutation({
        mutationFn: (params:MemberForm) =>
            membersApi.addMember(params),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['members'],
            });
        },
    });
    return {addMember}
}

export function useEditMemberItem() {
    const queryClient = useQueryClient();

    const editMember = useMutation({
        mutationKey: ['members', 'edit'],

        mutationFn: ({ id, params }: {
            id: number;
            params: MemberEditForm;
        }) => membersApi.editMember(id, params),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['members']
            });
        }
    });

    return { editMember };
}