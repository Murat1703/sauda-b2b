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

type DeliveryItem ={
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
    object: DeliveryItemObject,
    counterparty: DeliveryItemCounterParty,
    deal: DeliveryItemDeal,
    rfq: DeliveryItemDeal,
    rating: number| null,
    actions: []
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