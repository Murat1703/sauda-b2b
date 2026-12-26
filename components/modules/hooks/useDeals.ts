import { dealsApi } from "@/api/deals.api";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { DealsListParams, SupplierDealsListParams } from "../types/deals.types";

export function useDeals ( params?: DealsListParams ) {
    const deals =  useQuery({
        queryKey: ['deals', 'list', params],

        queryFn: ({ signal }) =>
            dealsApi.getDeals(signal, params),
        
        placeholderData: keepPreviousData,
        staleTime: 30_000,
    });
    return {deals}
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

export function useDealDeliveries(id:number){
    const dealItemDeliveriesTab = useQuery({
        queryKey: ['deal', 'deliveriestab', id],

        queryFn: ({ signal }) => {
            if (id === null) {
                throw new Error('Не указан ID сделки');
            }

            return dealsApi.getDealDeliveries(id, signal);
        },

        enabled: id !== null,

        staleTime: 60_000,
    });
    return {dealItemDeliveriesTab}
}

export function useDealPayments(id:number){
    const dealItemsPaymentsTab  = useQuery({
        queryKey: ['deal', 'paymentstab', id],

        queryFn: ({ signal }) => {
            if (id === null) {
                throw new Error('Не указан ID сделки');
            }

            return dealsApi.getDealPayments(id, signal);
        },

        enabled: id !== null,

        staleTime: 60_000,
    });
    return {dealItemsPaymentsTab}
}

export function useDealsDocuments(id:number){
    const dealsDocumentsTab  = useQuery({
        queryKey: ['deal', 'documentstab', id],

        queryFn: ({ signal }) => {
            if (id === null) {
                throw new Error('Не указан ID сделки');
            }

            return dealsApi.getDealDocuments(id, signal);
        },

        enabled: id !== null,

        staleTime: 60_000,
    });
    return {dealsDocumentsTab}
}

export function useSupplierDeals ( params?: SupplierDealsListParams ) {
    const deals =  useQuery({
        queryKey: ['deals-supplier', 'list', params],

        queryFn: ({ signal }) =>
            dealsApi.getSupplierDeals(signal, params),
        
        placeholderData: keepPreviousData,
        staleTime: 30_000,
    });
    return {deals}
}