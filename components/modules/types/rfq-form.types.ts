export type RfqsDraft = {
    title: string,
    category_ids: number[],
    object_id: number | null, 
    summary_mode: string,
    summary_days: number | null,
    budget: number | null,
    contact_email: string | null,
    items: RfqsDraftTableItem[],
    delivery_until: string | null,
    payment_mode: string,
    attachment_ids: string[],
    payment_term_id?: number
}

export type RfqsDraftTableItem = {
    name: string,
    model: string,
    brand?: string | null,
    quantity: number,
    unit_id: number
}