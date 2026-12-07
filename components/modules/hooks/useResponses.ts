'use client';

import { useQuery } from '@tanstack/react-query';
import { responsesApi } from '@/api/responses.api';

export function useResponses(id:number | null) {
    const response =  useQuery({
        queryKey: ['responses', 'detail', id],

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