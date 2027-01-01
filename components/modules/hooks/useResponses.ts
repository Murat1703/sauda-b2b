'use client';

import { useQuery, useQueryClient, keepPreviousData, useMutation } from '@tanstack/react-query';
import { responsesApi } from '@/api/responses.api';
import { CancelResponse, SupplierResponseParams } from '../types/responses.types';

export function useResponses(id:number | null) {
    const response =  useQuery({
        queryKey: ['responses'],

        queryFn: ({ signal }) => {
            if (id == null) {
                throw new Error('Не указан ID отклика');
            }
            return responsesApi.getResponseItem(id, signal);
        },

        enabled: id != null,

        staleTime: 30_000,
    });
    return {response}
}

export function useCancelResponseItem (){

    const queryClient = useQueryClient();

    const cancelResponse = useMutation({
        mutationKey: ['responses'],

        mutationFn: ({id, text}: {text:CancelResponse, id:number}) =>
            responsesApi.rejectResponse(id, text),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['responses']
            });
        }
    });

    return { cancelResponse };
}

export function useSupplierResponses (params: SupplierResponseParams, signal?: AbortSignal){
    const responses =  useQuery({
        queryKey: ['responses', 'supplier', params],

        queryFn: ({ signal }) =>
            responsesApi.getSupplierResponses(params, signal),

        placeholderData: keepPreviousData,

        staleTime: 30_000,
    });
    return {responses}
}
export function useSupplierResponseItem (id: number, signal?: AbortSignal){
    const responseSupplierItem =  useQuery({
        queryKey: ['responses', 'details', id],

        queryFn: ({ signal }) =>
            responsesApi.getSupplierResponseItem(id, signal),

        placeholderData: keepPreviousData,

        staleTime: 30_000,
    });
    return {responseSupplierItem}
}

// export function useRfqsItem(id?: number | null) {
//     const rfqsItem =  useQuery({
//         queryKey: ['rfqs', 'detail', id],

//         queryFn: ({ signal }) => {
//             if (id == null) {
//                 throw new Error('Не указан ID заявки');
//             }

//             return rfqsApi.getRfqItem(id, signal);
//         },

//         enabled: id != null,
//         staleTime: 60_000,
//     });
//     return {rfqsItem}
// }

// export function useRfqsItemViews(
//     id?: number | null,
//     params: RfqsViewsParams = {} 
// ) {
//     const rfqsItemViews = useQuery({
//         queryKey: ['rfqs', 'detail', id, 'views', params],

//         queryFn: ({signal}) => {
//             if (id == null) {
//                 throw new Error('Не указан ID заявки');
//             }

//             return rfqsApi.getRfqItemViews(id, signal, params);
//         },

//         enabled: id != null,
//         staleTime: 60_000,
//     });    

//     return {rfqsItemViews}

// }

// export function useRfqsItemResonses(
//     id?: number | null,
// ) {
//     const rfqsItemResponses = useQuery({
//         queryKey: ['rfqs', 'responses', id, 'responses'],

//         queryFn: ({signal}) => {
//             if (id == null) {
//                 throw new Error('Не указан ID заявки');
//             }

//             return rfqsApi.getRfqItemResponses(id, signal);
//         },

//         enabled: id != null,
//         staleTime: 60_000,
//     });    

//     return {rfqsItemResponses}

// }