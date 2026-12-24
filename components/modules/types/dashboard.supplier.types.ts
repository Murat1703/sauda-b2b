import { RfqsStatus } from "./rfqs.types"

export type  DashBoardSupplierResponse = {
    deals: DashBoardSupplierDeals,
    deliveries_today: SupplierDeliveriesCount,
    events: DashBoardSupplierEvent[],
    receivables: DashBoardSupplierReceivables,
    responses: DashBoardSupplierResponseResonses,
    rfqs: DashBoardSupplierResponseRfqs
}
export type SupplierDeliveriesCount = {
    items: [];
    summary: SupplierDeliveriesSummaryToday;
};

export type SupplierDeliveriesSummaryToday = {
    accepted: number;
    discrepancies: number;
    on_acceptance: number;
    planned: number;
};

type DashBoardSupplierDeals = {
    awaiting_confirmation: number,
    awaiting_payment: number,
    closed: number,
    in_progress: number
}

type DeliveriesToday = {
    items: [],
    summary: SummaryDeliveriesToday
}

type SummaryDeliveriesToday ={
    accepted: number,
    discrepanices: number,
    on_acceptance: number,
    planned: number
}

export type DashBoardSupplierEvent = {
    created_at: string, 
    id: number,
    message: string,
    subject: DashBoardSupplierEventSubject
    type: string,
}
type DashBoardSupplierEventSubject = {
    type: string,
    id: number
}

type DashBoardSupplierReceivables = {
    items: DashBoardSupplierReceivableItem[],
    summary: DashBoardSupplierReceivablesSummary
}
type DashBoardSupplierReceivablesSummary = {
    current: number,
    issued: number,
    overdue: number
}
type DashBoardSupplierReceivableItem = {
    actions: [],
    amount: number,
    counterparty: DashBoardSupplierReceivableItemCounterParty,
    created_at: string,
    deal: DashBoardSupplierReceivableItemDeal,
    due_date: string,
    id:number,
    invoice_issued_at: string,
    invoice_number: string,
    is_overdue: boolean,
    number: string,
    overdue_days: number,
    paid_amount: number,
    paid_at:string,
    percent: number,
    remaining: number,
    rfq: DashBoardSupplierReceivableItemDeal,
    stage: number,
    status: RfqsStatus,
    trigger: RfqsStatus
}
type DashBoardSupplierReceivableItemCounterParty = {
    bin: string,
    city: string,
    id: number,
    logo_url: string | null,
    name: string,
    display_name: string,
    number: string,
    rating: number | null,
    type: string
}
type DashBoardSupplierReceivableItemDeal = {
    id: number,
    number: string
}

type DashBoardSupplierResponseResonses = {
    draft: number,
    rejected: number,
    revision_requested: number,
    selected: number,
    submitted: number,
    viewed: number
}

type DashBoardSupplierResponseRfqs = {
    collecting: number, 
    invitations: number,
    matching: number
}