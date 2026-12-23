import { RfqsStatus } from "./rfqs.types"

 export type PaymentsResponse = {
    data: PaymentItem[],
    current_page:number,
    last_page: number,
    per_page: number,
    issued_from?: string,
    issued_to?: string,
    total: number,
    summary: PaymentsSummary
 }

 export type PaymentSummaryResponse = {
   summary: PaymentsSummary
 }
 export type PaymentsParams = {
    per_page?: number,
    page?: number,
    sort?: string,
    status?: string[],
    issued_from?: string,
    issued_to?: string,
    paid_at?: string,
    q?: string
 }

 export type PaymentFilters = {
   page: number,
   per_page: number,
   sort?: string,
   status?: string[],
   issued_from?: string,
   issued_to?: string,
   invoice_issued_at?: string,
   paid_at?: string,
   q?: string
 }
 export type GetPaymentItemResponse = {
   payment: PaymentResponse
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
 
export type PaymentItemResponse = {
   payment: PaymentResponse
}

export type PaymentResponse = {
   id:number,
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
   invoice_number: string, 
   invoice_issued_at: string,
   due_date: string,
   amount: number,
   paid_amount: number,
   paid_at: string | null,
   remaining: number,
   created_at: string,
   actions: string[],
   object: PaymentObject,
   responsible: PaymentResponsible,
   invoice: PaymentInvoice,
   invoice_reject_reason: PaymentInvoiceReason | null,
   sent_to_payment_at: string | null,
   transactions: string[]
}

type PaymentObject = {
   id: number,
   number:string,
   type: string,
   type_label: string,
   name: string,
   display_name: string,
   city: string,
   address: string,
   map_url: string | null,
   acceptance_hours: string

}

type PaymentInvoiceReason = {
   id: number | null,
   number: string | null,
   text: string
}

type PaymentResponsible = {
   id: number,
   number: string,
   full_name: string,
   short_name: string,
   role: string,
   role_label: string,
   phone: string,
   email: string| null,
   avatar_url: string | null,
   is_me: boolean
}
type PaymentInvoice = {
   document_id: number,
   number: string,
   status_label: string,
   files: PaymentInvoiceFile[]
}

type PaymentInvoiceFile = {
   id: string,
   name: string,
   mime: string,
   size: number,
   url: string,
   collection: string,
   created_at: string      
}
