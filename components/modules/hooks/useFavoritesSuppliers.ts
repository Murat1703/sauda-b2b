import { useState } from 'react';
import { suppliersApi } from '@/api/suppliers.api';

export function useFavoriteSuppliers(
    id: number,
    initialFavorite: boolean
) {
    const [isFavorite, setIsFavorite] = useState(initialFavorite);
    const [isLoading, setIsLoading] = useState(false);

    const toggleFavorite = async () => {
        if (isLoading) return;

        const previous = isFavorite;
        const next = !previous;

        setIsFavorite(next);
        setIsLoading(true);

        try {
            if (next) {
                await suppliersApi.addSupplierToFavorite(id);
            } else {
                await suppliersApi.deleteSuppliersFromFavorite(id);
            }
        } catch (error) {
            setIsFavorite(previous);
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    return {
        isFavorite,
        isLoading,
        toggleFavorite
    };
}