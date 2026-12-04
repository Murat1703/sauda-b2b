'use client';

import {
    useMutation,
    useQueryClient
} from '@tanstack/react-query';

import { suppliersApi } from '@/api/suppliers.api';

type FavoriteParams = {
    id: number;
    isFavorite: boolean;
};

export function useSupplierFavorite() {
    const queryClient = useQueryClient();

    const toggleFavorite = useMutation({
        mutationFn: ({ id, isFavorite }: FavoriteParams) =>
            isFavorite
                ? suppliersApi.deleteSuppliersFromFavorite(id)
                : suppliersApi.addSupplierToFavorite(id),

        onSettled: async (_, __, { id }) => {
            await Promise.all([
                queryClient.invalidateQueries({
                    queryKey: ['suppliers'],
                }),

                queryClient.invalidateQueries({
                    queryKey: ['supplier', id],
                }),
            ]);
        },
    });

    return { toggleFavorite };
}