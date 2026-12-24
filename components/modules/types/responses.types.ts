import { RfqsStatus } from "./rfqs.types"

export type ResponsesResponse = {
    response: ResponseItem
}
export type ResponseItem = {
    id: number,
    rfq_id: number,
    rfq_number: string,
    number: number,
    status: RfqsStatus,
    supplier: ResponseItemSupplier,
    author: ReponseItemAuthor,
    items_count: number,
    rfq_items_count: number,
    items_total: number,
    delivery_cost: number,
    total: number,
    submitted_at: string,
    updated_at: string,
    delivery_mode: string,
    warehouse: string | null,
    payment_term: ReposnseItemPaymentTerm
    comment: string,
    revision_comment: string | null,
    reject_reason: string | null,
    delivery_groups: DeliveryGroupItem[],
    items: ResponseItemItemsListItem[],
    attachments: [],
    decided_at: string | null,
    viewed_at: string
}
export type DeliveryGroupItem = {
    positions: [],
    delivery_date: string
}

export type ResponseItemItemsListItem = {
    id: number,
    rfq_item_id: number,
    position: number,
    name: string,
    brand: string | null,
    model: string,
    requested_quantity: number,
    unit: Unit,
    is_included: boolean,
    type: string,
    analog_name: string | null,
    quantity: number,
    is_short: boolean,
    price: number,
    sum: number,
    delivery_date: string
}

export type Unit = {
    id: number,
    code: string, 
    name: string
}

export type ResponseItemSupplier = {
    id: number,
    number: string, 
    type: string,
    name: string,
    bin: string | null,
    logo_url: string | null,
    city: string,
    ratring: number | null
}

export type ReponseItemAuthor = {
    id: number,
    number: string,
    full_name: string,
    short_name: string,
    role: string,
    role_label: string, 
    phone: string,
    email: string | null,
    avatar_url: string | null,
    is_me: boolean
}

export type ReposnseItemPaymentTerm = {
    id: number,
    name: string,
    stages: ReposnseItemPaymentTermStage[]
}
export type ReposnseItemPaymentTermStage = {
    percent: number,
    trigger: string
}

export type SupplierResponsesCount = {
    draft: number,
    rejected: number,
    revision_requested: number,
    selected: number,
    submitted: number,
    viewed: number
}