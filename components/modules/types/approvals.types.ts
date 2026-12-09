import { RfqsApprovalStep, RfqsStatus } from "./rfqs.types";

export type ApprovalTabFilter = 'pending' | 'rejected';

export type ApprovalsResponse = {
    rfqs: ApprovalRfqs[],
    deals: ApprovalDeal[],
    tabs: ApprovalItemTabs
}
export type ApprovalRejectReason = {
    reason_text: string
}

export type ApprovalDeal = {
    actions: string[],
    amount: number,
    approval: ApprovalDealItemApproval,
    approved_at: string | null,
    budget: number,
    budget_deviation_percent: number,
    city: string,
    closed_at: string | null,
    confirmed_at: string | null,
    coverage: RfqsStatus,
    created_at: string,
    deliveries: ApprovalDealDeliveries,
    delivery_cost: number,
    id: number,
    is_payment_overdue: boolean,
    items_amount: number,
    number: string,
    object: ApprovalDealObject,
    paid_amount: number,
    payments: ApprovalDealPayment,
    rating: number | null, 
    responsible: ApprovalDealResponsible,
    rfq: AprovalDealRfq,
    status: RfqsStatus,
    supplier: ApprovalDealSupplier,
}

type ApprovalDealSupplier = {
    bin: string,
    city: string,
    id: number,
    logo_url: string | null, 
    name: string,
    number: string, 
    rating: number,
    type: string
}

type AprovalDealRfq = {
    id:number,
    number: string,
    title: string
}

type ApprovalDealResponsible = {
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
type ApprovalDealPayment = {
    done: number,
    total: number,
}
type ApprovalDealObject={
    acceptance_hours: string,
    address: string,
    city: string,
    display_name: string,
    id: number,
    map_url: string | null,
    name: string,
    number: string,
    type: string,
    type_label: string
}
type ApprovalDealDeliveries = {
    done: number,
    total: number,
}
type ApprovalDealItemApproval = {
    can_decide: boolean,
    decided_at: string,
    id: number,
    reason: ApprovalItemReason,
    status: RfqsStatus,
    steps: ApprovalItemStep[] 
}
type ApprovalItemReason = {
    id: number | null,
    name: string | null,
    text: string
}


export type ApprovalRfqs = {
    id: number, 
    number: string,
    title: string, 
    status: RfqsStatus,
    is_private: boolean,
    object: ApprovalObject, 
    city: string,
    categories: ApprovalItemCategory[], 
    summary_mode: string, 
    budget: number,
    published_at: string | null,
    responses_until: string | null,
    days_left: string | null,
    created_at: string,
    responsible: ApprovalResponsible,
    approval: ApprovalItem, 
    stats: ApprovalItemStats, 
    deals: [],
    actions: [],

}

type ApprovalObject = {
    id: number, 
    number: string,
    type: string,
    type_label: string,
    name: string, 
    display_name: string,
    city: string,
    adress: string, 
    map_url: string | null,
    acceptance_hours: string | null
}
type ApprovalItemCategory = {
    id: number, 
    name: string,
    parent_id: number | null
}
type ApprovalResponsible = { 
    id: number,
    number: string,
    full_name: string,
    short_name: string,
    role: string,
    role_label: string,
    phone: string,
    email: string |  null,
    avatar_url: string | null,
    is_me: false
}
type ApprovalItem = {
    id: number,
    status: RfqsStatus,
    can_decide: boolean,
    reason: string | null,
    decided_at: string | null,
    steps: ApprovalItemStep[]
}
type ApprovalItemStep = {
    position: number, 
    status: string,
    is_current: boolean,
    member: ApprovalMember
    decided_at: string | null
}
type ApprovalMember = {
    id: number,
    number: string,
    full_name: string,
    short_name: string,
    role: string,
    role_label: string,
    phone: string,
    email: string | null,
    avatar_url: string | null,
    is_me: string | true
}
type ApprovalItemStats = {
    responses_count: number,
    new_responses_count: number,
    views_count: number,
    participants_count: number
}

type ApprovalItemTabs = {
    pending: number,
    rejected: number
}
export type ApprovalsParams = {
    signal?: AbortSignal,
    tab: ApprovalTabFilter | 'pending'
}