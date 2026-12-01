import type { PaginationItem } from "./Pagination.types";

export function getPaginationPages(
    currentPage: number,
    lastPage: number
): PaginationItem[] {

    if (lastPage <= 10) {
        return Array.from(
            { length: lastPage },
            (_, index) => index + 1
        );
    }

    if (currentPage <= 3) {
        return [
            1, 2, 3, '...',
            lastPage - 2,
            lastPage - 1,
            lastPage
        ];
    }

    if (currentPage >= lastPage - 2) {
        return [
            1, 2, 3, '...',
            lastPage - 2,
            lastPage - 1,
            lastPage
        ];
    }

    return [
        1,
        ...(currentPage > 3 ? ['...' as const] : []),
        currentPage - 1,
        currentPage,
        currentPage + 1,
        ...(currentPage < lastPage - 2 ? ['...' as const] : []),
        lastPage
    ].filter((item, index, array) =>
        item === '...' || array.indexOf(item) === index
    );
}