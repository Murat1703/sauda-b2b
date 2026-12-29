'use client';

import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { suppliersApi } from '@/api/suppliers.api';
import type {  GetSuppliersParams, SupplierBlackListReasonParams, SuppliersInvite } from '@/app/(dashboard)/suppliers/suppliers.types';

export function useSuppliers(
    params: GetSuppliersParams = {},
    id: number | null = null
) {
    const queryClient = useQueryClient();

    const suppliers = useQuery({
        queryKey: ['suppliers', 'list', params],

        queryFn: ({ signal }) =>
            suppliersApi.getSuppliers(params, signal),

        staleTime: 30_000,
    });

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

    const blackListSupplier = useMutation({

        mutationKey: ['suppliers', 'blacklist'],

        mutationFn: ({params, id}: {
            params: SupplierBlackListReasonParams;
            id: number;
        }) => 
            suppliersApi.addSupplierToBlackList(params, id),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['suppliers']
            });
        }
    });

    const addFavorite = useMutation({
        mutationFn: (id: number) =>
            suppliersApi.addSupplierToFavorite(id),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['suppliers'],
            });
        },
    });

    const removeFavorite = useMutation({
        mutationFn: (id: number) =>
            suppliersApi.deleteSuppliersFromFavorite(id),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['suppliers'],
            });
        },
    });

    return {
        suppliers,
        supplier,
        addFavorite,
        blackListSupplier,
        removeFavorite,
        inviteSupplier
    };
}
