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
/////////
export type SupplierResponsesCount = {
    draft: number,
    rejected: number,
    revision_requested: number,
    selected: number,
    submitted: number,
    viewed: number
}

export type SupplierResponseTabFilters = 'active' | 'archived'

export type SupplierResponseParams = {
    per_page: number | 10, 
    page: number | 1,
    tab: 'active' | 'archived',
    sort: string,
    status?: string[],
    rfq_status: string[],
    category_id?: number[],
    city?: [],
    q?: string
}

export type SupplierReposnseFilters ={
    per_page: number | 10, 
    page: number | 1,
    tab: 'active' | 'archived',
    sort: string,
    status: string[],
    rfq_status: string[],
    category_id: number[],
    city: string[],
    q: string
}

export type SupplierResponsesResponse = {
    data: SupplierResponseItem[],
    current_page:number,
    per_page: number,
    last_page: number,
    total: number
}

export type SupplierResponseItem = {
    id:number, 
    rfq_id:number,
    rfq_number: string,
    number: number,
    status: RfqsStatus,
    supplier: SupplierInfo, 
    author: SupplierAuthor,
    items_count: number,
    rfq_items_count: number,
    items_total: number,
    delivery_cost: number,
    total: number,
    submitted_at: string,
    updated_at: string,
    rfq: SupplierRfq
}
type SupplierInfo = {
    id: number,
    number: string,
    type: string,
    name: string,
    bin: string | null,
    logo_url: string |  null,
    city: string,
    rating: string | null
}
type SupplierAuthor = {
    id: 2,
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
type SupplierRfq = {
    id: number,
    number: string,
    title: string,
    status: RfqsStatus,
    buyer: SupplierRfqBuyer,
    object: SupplierRfqObject,
    responses_until: string,
    categories: SupplierRfqCategory[]
}
type SupplierRfqObject = {
    id: number,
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
type SupplierRfqBuyer = {
    id: number,
    number: string,
    type: string,
    name: string,
    bin: string | null,
    logo_url: string | null,
    city: string,
    rating: number | null
}
type SupplierRfqCategory = {
    id: number,
    name: string
}

export type Category = {
    id: number, 
    name: string, 
    children?: Category[]
}


export type SupplierResponseItemContenRes = {
    response: SupplierResItem
}
type SupplierResItem = {
    id: number,
    rfq_id: number,
    rfq_number: string,
    number: number,
    status: RfqsStatus,
    supplier: SupplierResItemSupplier,
    author: SupplierResItemAuthor,
    items_count: number,
    rfq_items_count: number,
    items_total: number,
    delivery_cost: number,
    total: number,
    submitted_at: string,
    updated_at: string,
    delivery_mode: string,
    warehouse: string | null,
    payment_term: string | null,
    comment:string | null,
    revision_comment: string | null,
    reject_reason: string | null,
    delivery_groups: SupplierResItemDeliveryGroup[],
    items: SupplierResItemItem[],
    attachments: string[],
    decided_at: string | null,
    viewed_at: string | null
}
type SupplierResItemSupplier = {
    id: number,
    number: string,
    type: string,
    name: string,
    bin: string | null,
    logo_url: string | null,
    city: string | null,
    rating: number | null
}
type SupplierResItemAuthor = {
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
type SupplierResItemDeliveryGroup = {
    positions: number[],
    delivery_date:string
}
type SupplierResItemItem = {
    id: number,
    rfq_item_id: number,
    position: number,
    name: string,
    brand: string | null,
    model: string | null,
    requested_quantity: number,
    unit: SupplierResItemItemUnit,
    is_included: boolean,
    type: string,
    analog_name: string | null,
    quantity: number,
    is_short: boolean,
    price: number,
    sum: number,
    delivery_date: string
}
type SupplierResItemItemUnit = {
    id: number, 
    name: string,
    code: string
}

export type CancelResponse = {
    reason_text: string,
}