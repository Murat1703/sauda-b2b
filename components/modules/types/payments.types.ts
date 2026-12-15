import { RfqsStatus } from "./rfqs.types"

 export type PaymentsResponse = {
    data: PaymentItem[],
    current_page:number,
    last_page: number,
    per_page: number,
    total: number,
    summary: PaymentsSummary
 }

 export type PaymentsParams = {
    per_page?: number,
    page?: number,
    sort?: string,
    status?: string[],
    invoice_issued_at?: string,
    paid_at?: string,
    q?: string
 }
 export type PaymentItem = {
    id: number,
    number: string,
    stage: number,
    trigger: RfqsStatus,
    percent: number, 
    status: RfqsStatus,
    is_overdue: boolean,
    overdue_days: number,
    counterparty: PaymentCounterparty,
    deal: PaymentDeal,
    rfq: PaymentDeal,
    invoice_number: string | null,
    invoice_issued_at: string | null,
    due_date: string | null,
    amount: number, 
    paid_amount: number,
    remaining: number,
    paid_at: string | null,
    created_at: string,
    actions: []
 }
 type PaymentCounterparty = {
    id:number,
    number: string,
    type: string, 
    name: string,
    bin: string,
    logo_url: string | null,
    city: string,
    rating: number | null
 }

 type PaymentDeal = {
    id:number,
    number: string
 }

 type PaymentsSummary = {
    current: number,
    issued: number,
    overdue:number
 }
 
