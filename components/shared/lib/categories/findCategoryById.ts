import type { Category } from '@/components/modules/types/categories.types';

export function findCategoryById(
    categories: Category[],
    id: number
): Category | undefined {

    for (const category of categories) {

        if (category.id === id) {
            return category;
        }

        const found = findCategoryById(
            category.children ?? [],
            id
        );

        if (found) {
            return found;
        }
    }

    return undefined;
}