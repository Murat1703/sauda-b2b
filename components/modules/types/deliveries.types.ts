import { RfqsStatus } from "./rfqs.types"

export type DeliveriesResponse = {
    data : DeliveryItem[],
    current_page: number,
    last_page: number,
    per_page: number,
    total: number,
    tabs: DeliveriesTabItem
}
export type DeliveriesSumaryResponse = {
    summary: DeliveriesSummary
}
export type DeliveriesSummary = {
    date: string,
    in_transit: number,
    planned: number,
    on_acceptance: number,
    accepted: number,
    discrepancies: number
}
export type DeliveriesSummaryParams = {
    date: string
}

export type DeliveryFilters = {
    status: string[] ,
    object_id: number[] ,
    date_from: string | null,
    date_to: string | null,
    q: string | null
}
export type DeliveriesParams = {
    tab?: string,
    per_page?: number,
    page?: number,
    status?: string[],
    object_id?: [],
    deal_id?: number,
    date_from?: string,
    date_to?:string,
    q?: string
}
export type DeliveriesTabFilter = 'active' | 'archived';


type DeliveriesTabItem = {
    active: number,
    archived: number
}
export type DeliveryItemRes = {
    delivery: DeliveryItem
}
export type DeliveryItem ={
    id:number,
    number: string,
    type: RfqsStatus,
    status: RfqsStatus,
    planned_date: string,
    time_from: string,
    time_to: string,
    actual_at: string | null,
    is_overdue: boolean,
    items_count: number,
    confirmed_at: string | null,
    object: DeliveryItemObject,
    object_note: string,
    responsible: DeliveryResponsible,
    receiver: DeliveryReceiver,
    counterparty: DeliveryItemCounterParty,
    deal: DeliveryItemDeal,
    rfq: DeliveryItemDeal,
    rating: number | null,
    rating_comment: string | null,
    actions: []
}
type DeliveryResponsible = {
    avatar_url: string,
    email: string | null, 
    full_name: string , 
    id: number,
    is_me: boolean,
    number: string,
    phone: string, 
    role: string, 
    role_label: string,
    short_name: string
}
type DeliveryItemObject = {
    id:number,
    number: string,
    type: string,
    type_label: string,
    name: string,
    display_name: string,
    city: string,
    address: string,
    map_url: string | null,
    acceptance_hours: string
}
type DeliveryItemCounterParty = {
    id:number,
    number: string,
    type: string,
    name: string,
    bin: string | null,
    logo_url: string | null,
    city: string,
    rating: number | null
}
type DeliveryItemDeal = {
    id: number, 
    number: string
}
type DeliveryReceiver = {
    avatar_url: string | null,
    email: string | null,
    full_name: string, 
    id: number,
    is_me: boolean,
    number: string,
    phone: string, 
    role: string, 
    role_label: string,
    short_name: string,
    whatsapp: string
}