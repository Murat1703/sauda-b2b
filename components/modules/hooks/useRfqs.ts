'use client';

import { useQuery, useQueryClient, useMutation, keepPreviousData } from '@tanstack/react-query';
import { rfqsApi } from '@/api/rfqs.api';
import type {
    RfqsParams,
    RfqsViewsParams
} from '../types/rfqs.types';
import type { RfqsDraft } from '../types/rfq-form.types';
import { downloadFile } from '@/components/shared/lib/files/downLoadFile';
import { RfqsSupplierParams } from '../types/rfqs.supplier.types';

export function useRfqs(params: RfqsParams = {}) {
    const rfqs =  useQuery({
        queryKey: ['rfqs', 'list', params],

        queryFn: ({ signal }) =>
            rfqsApi.getRfqs(params, signal),

        placeholderData: keepPreviousData,
        staleTime: 30_000,
    });
    return {rfqs}
}

export function useRfqsItem(id?: number | null) {
    const rfqsItem =  useQuery({
        queryKey: ['rfqs', 'detail', id],

        queryFn: ({ signal }) => {
            if (id == null) {
                throw new Error('Не указан ID заявки');
            }

            return rfqsApi.getRfqItem(id, signal);
        },

        enabled: id != null,
        staleTime: 60_000,
    });
    return {rfqsItem}
}

export function useRfqsItemViews(
    id?: number | null,
    params: RfqsViewsParams = {} 
) {
    const rfqsItemViews = useQuery({
        queryKey: ['rfqs', 'detail', id, 'views', params],

        queryFn: ({signal}) => {
            if (id == null) {
                throw new Error('Не указан ID заявки');
            }

            return rfqsApi.getRfqItemViews(id, signal, params);
        },

        enabled: id != null,
        staleTime: 60_000,
    });    

    return {rfqsItemViews}

}

export function useRfqsItemResonses(
    id?: number | null,
) {
    const rfqsItemResponses = useQuery({
        queryKey: ['rfqs', 'responses', id, 'responses'],

        queryFn: ({signal}) => {
            if (id == null) {
                throw new Error('Не указан ID заявки');
            }

            return rfqsApi.getRfqItemResponses(id, signal);
        },

        enabled: id != null,
        staleTime: 60_000,
    });    

    return {rfqsItemResponses}

}

export function useRfqsItemComparison(
    id?: number | null,
) {
    const rfqsItemComparison = useQuery({
        queryKey: ['rfqs', 'comparison', id, 'details'],

        queryFn: ({signal}) => {
            if (id == null) {
                throw new Error('Не указан ID заявки');
            }

            return rfqsApi.getRfqItemComparison(id, signal);
        },

        enabled: id != null,
        staleTime: 60_000,
    });    

    return {rfqsItemComparison}

}

export function useRfqsItemDeals(
    id?: number | null,
) {
    const rfqsItemDeals = useQuery({
        queryKey: ['rfqs', 'deals', id, 'deals'],

        queryFn: ({signal}) => {
            if (id == null) {
                throw new Error('Не указан ID заявки');
            }

            return rfqsApi.getRfqItemDeals(id, signal);
        },

        enabled: id != null,
        staleTime: 60_000,
    });    

    return {rfqsItemDeals}

}

export function useCreateRfqs(){
    const queryClient = useQueryClient();

    const createRfq = useMutation({
        mutationKey: ['rfqs', 'create'],

        mutationFn: (body: RfqsDraft) =>
            rfqsApi.postRfqs(body),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['rfqs']
            });
        }
    });

    return { createRfq };

}

export function useSubmitRfq(){
    const queryClient = useQueryClient();

    const submitRfq = useMutation({
        mutationKey: ['rfqs', 'submit'],

        mutationFn: ({body, id}: {body: RfqsDraft, id:number}) =>
            rfqsApi.submitRfqs(body, id),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['rfqs']
            });
        }
    });

    return { submitRfq };

}

export function useEditRfq() {

    const queryClient = useQueryClient();

    const editRfq = useMutation({

        mutationKey: ['rfqs', 'edit'],

        mutationFn: ({
            id,
            body
        }: {
            id: number;
            body: Partial<RfqsDraft>;
        }) => rfqsApi.editRfqs(body, id),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['rfqs']
            });
        }
    });

    return { editRfq };
}

export function useCancelRfq() {

    const queryClient = useQueryClient();

    const cancelRfq = useMutation({

        mutationKey: ['rfqs', 'cancel'],

        mutationFn: (id: number) =>
            rfqsApi.cancelRfqs(id),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['rfqs']
            });
        }
    });

    return { cancelRfq };
}

export function useDownloadRfq(id?: number) {

    const downloadRfq = useMutation({

        mutationKey: ['rfqs', 'download'],

        mutationFn: (id: number) =>
            rfqsApi.downLoadRfqs(id),

        onSuccess: (blob, id) => {
            downloadFile(blob, `rfq-${id}.zip`);
        },
    });

    return { downloadRfq };

}

export function useDeleteDrafts() {
    const queryClient = useQueryClient();

    const deleteDraft = useMutation({
        mutationKey: ['rfqs', 'delete'],

        mutationFn: (id: number) =>
            rfqsApi.deleteDraftRfq(id),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['rfqs']
            });
        }
    });

    return { deleteDraft };

}

export function useSupplierRfqs(params: RfqsSupplierParams) {
    const supplierRfqs =  useQuery({
        queryKey: ['supplier-rfqs', 'list', params],

        queryFn: ({ signal }) =>
            rfqsApi.getSupplierRfqs(params, signal),
        
        placeholderData: keepPreviousData,
        staleTime: 30_000,
    });
    return {supplierRfqs}
}

export function useSupplierRfqsItem(id?: number | null) {
    const rfqsItem =  useQuery({
        queryKey: ['rfqs-supplier', 'detail', id],

        queryFn: ({ signal }) => {
            if (id == null) {
                throw new Error('Не указан ID заявки');
            }

            return rfqsApi.getSupplierRfqsItem(id, signal);
        },

        enabled: id != null,
        staleTime: 60_000,
    });
    return {rfqsItem}
}

export function useSupplierAddFavoriteRfqsItem() {
    const queryClient = useQueryClient();

    const addFavoriteRfqs = useMutation({
        mutationKey: ['supplier-rfqs', 'list', 'favorite'],

        mutationFn: ({
            id
        }: {
            id: number;
        }) => rfqsApi.addFavoriteSupplierRfqs(id),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['supplier-rfqs', 'list']
            });
        }
    });

    return { addFavoriteRfqs };

}

export function useSupplierDeleteFromFavoriteRfqsItem() {
    const queryClient = useQueryClient();

    const deleteFromFavoritesRfqs = useMutation({
        mutationKey: ['supplier-rfqs', 'list', 'favorite', 'delete'],

        mutationFn: ({
            id
        }: {
            id: number;
        }) => rfqsApi.deleteFromFavoriteSupplierRfqs(id),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['supplier-rfqs', 'list']
            });
        }
    });

    return { deleteFromFavoritesRfqs };

}