import { dealsApi } from "@/api/deals.api";
import { useQuery } from "@tanstack/react-query";

export function useDeals () {
}

export function useDealItem(id: number | null = null){
    const dealItem = useQuery({
        queryKey: ['deal', id],

        queryFn: ({ signal }) => {
            if (id === null) {
                throw new Error('Не указан ID поставщика');
            }

            return dealsApi.getDeal(id, signal);
        },

        enabled: id !== null,

        staleTime: 60_000,
    });
    return {dealItem}
}