export type SupplierResponsesStatus = {
    value: string, 
    label: string
}
export type SupplierData = {
    id: number, 
    number: string, 
    type: string, 
    name: string,
    bin: string | null,
    logo_url: string | null, 
    city: string, 
    rating: number | null
}

export type Author = [{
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
}]

export type RfqInfo ={
    id: number,
    number: string,
    title: string
}

export type SupplierResponsesInfo = {
    id: number,
    rfq_id: number,
    rfq_number: string,
    number: number,
    status: SupplierResponsesStatus,
    supplier: SupplierData,
    author: Author,
    items_count: number, 
    rfq_items_count: number,
    delivery_cost: number, 
    items_total: number,
    submitted_at: string,
    updated_at: string,
    rfq: RfqInfo,
}

export type SupplierResponses = {   
    data: SupplierResponsesInfo[],
    current_page: number,
    last_page: number,
    per_page: number, 
    total: number
}
