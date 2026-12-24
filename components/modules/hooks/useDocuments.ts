import { documentsApi } from "@/api/documents.api";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { DocumentsParams } from "../types/documents.types";

export function useDocuments ( params?: DocumentsParams  ) {
    const documents =  useQuery({
        queryKey: ['documents', 'list', params],

        queryFn: ({ signal }) =>
            documentsApi.getDocuments(signal, params),

        placeholderData: keepPreviousData,

        staleTime: 30_000,
    });
    return {documents}
}

export function useDocumentItem( id:number ) {
    const documentItem =  useQuery({
        queryKey: ['document', 'details', id],

        queryFn: ({ signal }) =>
            documentsApi.getDocumentItem(id, signal),

        placeholderData: keepPreviousData,

        staleTime: 30_000,
    });
    return {documentItem}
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