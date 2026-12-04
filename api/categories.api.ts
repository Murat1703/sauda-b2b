import { api } from '@/components/shared/api/client';
import type { CategoriesResponse } from '@/components/modules/types/categories.types';



export const categoriesApi = {
    async getCategories(
        signal?:AbortSignal,
    ) {
        const { data } = await api.get<CategoriesResponse>(
            '/procurement/categories',
            {
                signal,
            }
        );
        return data;
    },
};