'use client';

import { useQuery } from '@tanstack/react-query';
import { categoriesApi } from '@/api/categories.api';

export function useCategories() {

    const categories = useQuery({
        queryKey: ['categories'],

        queryFn: ({ signal }) =>
            categoriesApi.getCategories(signal),

        staleTime: 30_000,
    });

    return {
        categories
    };
}