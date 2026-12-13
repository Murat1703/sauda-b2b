export type PaginationProps = {
    currentPage: number;
    lastPage: number;
    perPage: number;
    perPageOptions?: number[];
    onPageChange: (page: number) => void;
    onPerPageChange: (perPage: number) => void;
    disabled?: boolean;
    isDeliveries?: boolean,
};

export type PaginationItem = number | '...';