import { dictionariesApi } from "@/api/dictionaries.api";
import { useQuery } from "@tanstack/react-query";

export function useDictionaries ( ) {
    const dictionaries =  useQuery({
        queryKey: ['dictionaries', 'list'],

        queryFn: ({ signal }) =>
            dictionariesApi.getDictionaries(signal),

        staleTime: 30_000,
    });
    return {dictionaries}
}