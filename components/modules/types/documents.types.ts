import { RfqsStatus } from "./rfqs.types"

export type DocumentsResponse = {
    data: DocumentsItem[],
    current_page: number,
    last_page: number,
    per_page: number,
    total: number
}

export type DocumentsFilters = {
    per_page: number, 
    page: number,
    sort: string,
    type: string[],
    status: string[],
    supplier_id: number[],
    created_from: string, 
    q: string
}
export type DocumentsParams = {
    per_page?: number,
    page?: number,
    sort?: string,
    type?: string[],
    status?: string[],
    supplier_id?:number[],
    buyer_id?: number[],
    deal_id?: number,
    created_from?: string,
    created_to?: string,
    q?: string
}
export type DocumentItemResponse = {
    document: DocumentsItem
}
export type DocumentsItem = {
    id:number,
    number: string,
    external_number: string,
    type: RfqsStatus,
    status: RfqsStatus,
    counterparty: DocumentsItemCounterParty,
    deal: DocumentItemDealRfqPayment,
    object: DocumentItemObject,
    rfq: DocumentItemDealRfqPayment,
    delivery: DocumentItemDelivery, 
    object_note: string | null,
    payment: DocumentItemDealRfqPayment,
    files: DocumentFileItem[],
    issued_at: string,
    created_at: string,
    responsible: DocumentItemResponsible,
    accepted_by: DocumentItemResponsible
}

type DocumentItemResponsible = {
    avatar_url: string | null,
    email: string | null, 
    full_name: string,
    id: number,
    is_me: boolean,
    number: string,
    phone: string,
    role: string,
    role_label: string,
    short_name: string
}
type DocumentItemObject = {
    acceptance_hours: string,
    address: string,
    city: string,
    display_name: string,
    id: number,
    map_url: string | null ,
    name: string,
    number: string,
    type: string,
    type_label: string
}
type DocumentItemDelivery = {
    id:number, 
    number: string
}
export type DocumentsItemCounterParty = {
    id:number,
    number:string,
    type: string,
    name: string,
    bin: string | null,
    city: string
    logo_url: string | null,
    rating: number | null     
}
type DocumentItemDealRfqPayment = {
    id:number,
    number: string
}
type DocumentFileItem = {
    id: string,
    name: string,
    mime: string,
    size: number,
    url: string, 
    collection: string,
    created_at: string
}