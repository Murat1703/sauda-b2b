'use client';

import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { suppliersApi } from '@/api/suppliers.api';
import type {  GetSuppliersParams, SupplierBlackListReasonParams, SuppliersInvite } from '@/app/(dashboard)/suppliers/suppliers.types';

export function useSuppliers(
    params: GetSuppliersParams = {},
) {

    const suppliers = useQuery({
        queryKey: ['suppliers', 'list', params],

        queryFn: ({ signal }) =>
            suppliersApi.getSuppliers(params, signal),

        staleTime: 30_000,
    });


    return  {suppliers}

}


export function useSupplierItem(id:number){
    const supplier = useQuery({
        queryKey: ['supplier', id],

        queryFn: ({ signal }) => {
            if (id === null) {
                throw new Error('Не указан ID поставщика');
            }

            return suppliersApi.getSupplier(id, signal);
        },

        enabled: id !== null,

        staleTime: 60_000,
    });
    return {supplier}
}

export function useInviteSupplier(){
    const queryClient = useQueryClient();
    const inviteSupplier = useMutation({

        mutationKey: ['suppliers', 'invite'],

        mutationFn: (params: SuppliersInvite) =>
            suppliersApi.inviteSupplier(params),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['suppliers']
            });
        }
    });
    return {inviteSupplier}
}

export function useAddFavoriteSupplier(){
    const queryClient = useQueryClient();
    const addFavorite = useMutation({
        mutationFn: (id: number) =>
            suppliersApi.addSupplierToFavorite(id),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['suppliers'],
            });
        },
    });
    return {addFavorite}
}

export function useRemoveFavoriteSupplier(){
    const queryClient = useQueryClient();

    const removeFavorite = useMutation({
        mutationFn: (id: number) =>
            suppliersApi.deleteSuppliersFromFavorite(id),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['suppliers'],
            });
        },
    });

    return {removeFavorite}
}

export function useBlackListSupplier(id:number){
    const queryClient = useQueryClient();

    const blackListSupplier = useMutation({

        mutationKey: ['suppliers', 'blacklist', id],

        mutationFn: ({params, id}: {
            params: SupplierBlackListReasonParams;
            id: number;
        }) => 
            suppliersApi.addSupplierToBlackList(params, id),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['suppliers']
            });
            await queryClient.invalidateQueries({
                queryKey: ['supplier', id]
            });
        }
    });

    return {blackListSupplier}
}

export function useSupplierDeleteFromBlackList(id:number){
    const queryClient = useQueryClient();

    const deleteFromBlackList = useMutation({

        mutationKey: ['suppliers', 'blacklist', id],

        mutationFn: ({id}: {
            id: number;
        }) => 
            suppliersApi.deleteSupplierFromBlackList(id),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['suppliers']
            });
            await queryClient.invalidateQueries({
                queryKey: ['supplier', id]
            });
            
        }
    });

    return {deleteFromBlackList}
}