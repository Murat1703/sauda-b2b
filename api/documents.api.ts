import { api } from '@/components/shared/api/client';
import { DocumentItemResponse, DocumentsItem, DocumentsParams, DocumentsResponse } from '@/components/modules/types/documents.types';

export const documentsApi = {

    async getDocuments(signal?: AbortSignal, params?:DocumentsParams){
        const response = await api.get<DocumentsResponse>(
            `/procurement/documents/`,
            {signal, params}
        );
        return response.data;
    },
    async getDocumentItem(id:number, signal?: AbortSignal){
        const response = await api.get<DocumentItemResponse>(
            `/procurement/documents/${id}`,
            {signal}
        );
        return response.data;
    },

    // async getDeal(id: number, signal?: AbortSignal){
    //     const response = await api.get<DealItemResponse>(
    //         `/procurement/deals/${id}`,
    //         {signal}
    //     );
    //     return response.data;
    // },

    // async getDealDeliveries(id: number, signal?: AbortSignal){
    //     const response = await api.get<DealDeliveriesTabResponse>(
    //         `/procurement/deals/${id}/deliveries`,
    //         {signal}
    //     );
    //     return response.data;
    // },

    // async getDealPayments(id: number, signal?: AbortSignal){
    //     const payment = await api.get<DealTabPaymentsResponse>(
    //         `/procurement/deals/${id}/payments`,
    //         {signal}
    //     );
    //     return payment.data;
    // },

    // async getDealDocuments(id: number, signal?: AbortSignal){
    //     const documents = await api.get<DealTabDocumentsResponse>(
    //         `/procurement/deals/${id}/documents`,
    //         {signal}
    //     );
    //     return documents.data;
    // }

}
