import { dashboardApi } from "@/api/dashboard.api";
import { useQuery } from "@tanstack/react-query";
import { DashBoardSupplierResponse } from "../types/dashboard.supplier.types";

export function useDashBoard (signal?:AbortSignal) {
    const dashboard =  useQuery({
        queryKey: ['dashboard', signal],

        queryFn: ({ signal }) =>
            dashboardApi.getSupplierDashBoard(signal),

        staleTime: 30_000,
    });
    return {dashboard}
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