'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { paymentsApi } from '@/api/payments.api';
import { PaymentsParams } from '../types/payments.types';

export function usePayments( params: PaymentsParams = {}) {
    const payments =  useQuery({
        queryKey: ['payments', 'list', params],

        queryFn: ({ signal }) =>
            paymentsApi.getPayments(signal, params),

        staleTime: 30_000,
    });
    return {payments}
}

export function usePaymentItem(id:number | null) {
    const paymentItem =  useQuery({
        queryKey: ['payments', 'details', id],

        queryFn: ({ signal }) =>{
            if (id == null){throw new Error('Проверьте ID')}
            return paymentsApi.getPaymentItem(id, signal)

        },
        enabled: id!=null,

        staleTime: 30_000,
    });
    return {paymentItem}
}

export function usePaymensSummary(){
    const paymentsSummary =  useQuery({
        queryKey: ['payments', 'summary'],

        queryFn: ({ signal }) =>{
            return paymentsApi.getPaymentSummary( signal)

        },

        staleTime: 30_000,
    });
    return {paymentsSummary}
}

export function useConfirmPayment() {
    const queryClient = useQueryClient();

    const confirmPayment = useMutation({
        mutationKey: ['payments', 'confirm'],

        mutationFn: (id: number) =>
            paymentsApi.confirmPayment(id),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['payments']
            });
        }
    });

    return { confirmPayment };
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

// export function useRfqsItemComparison(
//     id?: number | null,
// ) {
//     const rfqsItemComparison = useQuery({
//         queryKey: ['rfqs', 'comparison', id, 'details'],

//         queryFn: ({signal}) => {
//             if (id == null) {
//                 throw new Error('Не указан ID заявки');
//             }

//             return rfqsApi.getRfqItemComparison(id, signal);
//         },

//         enabled: id != null,
//         staleTime: 60_000,
//     });    

//     return {rfqsItemComparison}

// }