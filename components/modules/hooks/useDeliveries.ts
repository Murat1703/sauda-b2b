import { deliveriesApi } from "@/api/deliveries.api";
import { useQuery } from "@tanstack/react-query";
import type { DeliveriesParams, DeliveriesSummaryParams  } from "../types/deliveries.types";

export function useDeliveries ( params?: DeliveriesParams ) {
    const deliveries =  useQuery({
        queryKey: ['deliveries', 'list', params],

        queryFn: ({ signal }) =>
            deliveriesApi.getDeliveries(signal, params),

        staleTime: 30_000,
    });
    return {deliveries}
}

export function useDeliveriesSummary (params: DeliveriesSummaryParams) {
    const deliveriesSummary =  useQuery({
        queryKey: ['deliveries', 'summary', params],

        queryFn: ({ signal }) =>
            deliveriesApi.getDeliveriesSummary( params, signal),

        staleTime: 30_000,
    });
    return {deliveriesSummary}
}

export function useDeliveryItem(id:number){
    const deliveryItem =  useQuery({
        queryKey: ['deliveryItem', 'detail', id],

        queryFn: ({ signal }) =>
            deliveriesApi.getDeliveryItem(id, signal),

        staleTime: 30_000,
    });
    return {deliveryItem}
}

// export function useDealItem(id: number | null = null){
//     const dealItem = useQuery({
//         queryKey: ['deal', id],

//         queryFn: ({ signal }) => {
//             if (id === null) {
//                 throw new Error('Не указан ID поставщика');
//             }

//             return dealsApi.getDeal(id, signal);
//         },

//         enabled: id !== null,

//         staleTime: 60_000,
//     });
//     return {dealItem}
// }

// export function useDealDeliveries(id:number){
//     const dealItemDeliveriesTab = useQuery({
//         queryKey: ['deal', 'deliveriestab', id],

//         queryFn: ({ signal }) => {
//             if (id === null) {
//                 throw new Error('Не указан ID сделки');
//             }

//             return dealsApi.getDealDeliveries(id, signal);
//         },

//         enabled: id !== null,

//         staleTime: 60_000,
//     });
//     return {dealItemDeliveriesTab}
// }

// export function useDealPayments(id:number){
//     const dealItemsPaymentsTab  = useQuery({
//         queryKey: ['deal', 'paymentstab', id],

//         queryFn: ({ signal }) => {
//             if (id === null) {
//                 throw new Error('Не указан ID сделки');
//             }

//             return dealsApi.getDealPayments(id, signal);
//         },

//         enabled: id !== null,

//         staleTime: 60_000,
//     });
//     return {dealItemsPaymentsTab}
// }

// export function useDealsDocuments(id:number){
//     const dealsDocumentsTab  = useQuery({
//         queryKey: ['deal', 'documentstab', id],

//         queryFn: ({ signal }) => {
//             if (id === null) {
//                 throw new Error('Не указан ID сделки');
//             }

//             return dealsApi.getDealDocuments(id, signal);
//         },

//         enabled: id !== null,

//         staleTime: 60_000,
//     });
//     return {dealsDocumentsTab}
// }