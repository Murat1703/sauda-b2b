import { Unit } from "./responses.types";
import { RfqsStatus } from "./rfqs.types";

export type DealItemResponse = {
    deal: DealItem;
};

export type DealsListResponse = {
    data: DealListItem[];
    current_page: number,
    last_page: number,
    per_page: number,
    total: number,
    tabs: DealListTabs,
    sumary: DealListSummary
};


export type SupplierDealsListResponse = {
    data: DealListItem[];
    current_page: number,
    last_page: number,
    per_page: number,
    total: number,
    tabs: SupplierDealListTabs,
    summary: DealListSummary
};
export type DealsListParams = {
    tab?: DealTabFilter,
    per_page?: number,
    page?: number,
    sort?:string,
    status?: string[],
    supplier_id?: number[],
    buyer_id?: number[],
    object_id?: number[],
    city? : string[],
    created_from?: string,
    created_to?:string,
    q?: string
}
export type SupplierDealsListParams = {
    tab?: SupplierDealTabFilter,
    per_page?: number,
    page?: number,
    sort?:string,
    status?: string[],
    supplier_id?: number[],
    buyer_id?: number[],
    object_id?: number[],
    city? : string[],
    created_from?: string,  
    created_to?:string,
    q?: string
}
export type DealsListFilters = {
    per_page:number | 10,    
    page: number | 1,
    sort:string,
    status: string[],
    supplier_id: number[],
    buyer_id: number[],
    object_id: number[],
    city : string[],
    created_from: string | null,
    created_to:string | null,
    q: string | null
}

export type DealListItemResponse = {
    deal: DealListItem
}

export type DealListItemDeliveriesResponse = {
    deliveries: DealListItemDelivery[]
}
type DealListItemDelivery = {
    id:number, 
    number: string, 
    type: RfqsStatus,
    status: RfqsStatus, 
    planned_date: string,
    time_from: string | null,
    time_to: string | null,
    actual_at: string | null,
    is_overdue: boolean,
    items_count: number, 
    object: DealsListDeliveryObject,
    counterparty: DealListDeliveryCounterparty,
    deal: DealListDeliveryDeal,
    rfq: DealListDeliveryDeal
    rating: number | null,
    actions: string[],
    object_note: string | null,
    responsible: DealListDeliveryResponsible,
    warehouse: string | null,
    confirmed_at: string | null,
    dispatched_at: string | null,
    accepted_by: string | null,
    receiver: DealListDeliveryReceiver,
    items: DealListDeliveryItem[], 
    photos: [],
    documents: [],
    comment: string | null,
    reject_reason: string | null,
    rating_comment: string | null,
    follow_up_delivery: string | null,
    parent_delivery_id: number | null
}
type DealListDeliveryItem = {
    id: number, 
    deal_item_id: number, 
    position: number, 
    name: string,
    model: string,
    brand: string | null,
    analog_name: string | null,
    unit: Unit,
    quantity_planned: number, 
    quantity_actual: number| null,
    is_short: boolean
}
type DealListDeliveryReceiver = {
    id:number, 
    number: string, 
    full_name: string,
    short_name: string,
    role: string,
    role_label: string,
    phone: string,
    email: string | null,
    avatar_url: string | null,
    is_me:boolean,
    whatsapp: string
}
type DealListDeliveryResponsible = {
    id:number, 
    number: string, 
    full_name: string,
    short_name: string,
    role: string,
    role_label: string,
    phone: string,
    email: string | null,
    avatar_url: string | null,
    is_me:boolean
}
type DealListDeliveryDeal = {
    id:number, 
    number: string
}
type DealListDeliveryCounterparty = {
    id: number, 
    number: string,
    type: string, 
    name: string, 
    bin: string | null, 
    logo_url: string | null,
    city: string,
    rating: number | null
}
type DealsListDeliveryObject = {
    id:number, 
    number: string, 
    type: string,
    type_label: string,
    name: string, 
    display_name: string,
    city: string, 
    address: string,
    map_url: string | null,
    acceptance_hours: string | null
}
export type DealListItem = {
    id:number,
    number: string,
    budget: number,
    budget_deviation_percent: number , 
    status: DealStatus,
    object_note: string,
    rfq: DealRfq,
    coverage: DealCoverage,
    object: DealObject,
    categories: DealListItemCat[]
    city: string,
    responsible: DealResponsible,
    amount: number, 
    items_amount: number,
    delivery_cost: number,
    paid_amount: number,
    deliveries: DealDeliveries,
    payments: DealPayments,
    is_payment_overdue: boolean,
    approved_at: string, 
    confirmed_at: string | null,
    closed_at: string | null,
    created_at: string,
    buyer: DealBuyer,
    delivery_until: string,
    alerts: DealItemAlert[],
    rating: number | null,
    actions: string[],
    items: DealListItemContent[]
    supplier: DealSupplier,
    delivery_groups: DealListItemDeliveryGroup[], 
    delivery_mode: string, 
    payment_term: DealListItemPaymentTerm,
    supplier_comment: string,
    supplier_attachments: DealAttachment[],
    buyer_attachments: DealAttachment[],
    buyer_contacts: DealListItemBuyerContacts
}
type DealListItemBuyerContacts = {
    company: DealListItemBuyerContactsCompany,
    responsible:DealListItemBuyerContactsResponsible
}
type DealListItemBuyerContactsCompany = {
    address: string, 
    bin: string, 
    city: string, 
    id: number, 
    email: string | null,
    logo_url: string | null, 
    map_url: string | null, 
    name: string, 
    number: string, 
    phone: string, 
    rating: number | null, 
    type: string
}
type DealListItemBuyerContactsResponsible = {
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
type DealListItemPaymentTerm = {
    id:number, 
    name: string,
    stages: DealListItemPaymentTermStage[]
}
type DealListItemPaymentTermStage={
    percent: number,
    trigger: string
}
type DealListItemContent = {
    analog_name: string | null, 
    brand: string | null, 
    delivery_date: string, 
    id:number, 
    is_short: boolean, 
    model: string, 
    name: string, 
    position: number, 
    price: number,
    quantity: number, 
    requested_quantity: number, 
    rfq_item_id: number, 
    sum: number, 
    type: string, 
    unit: Unit, 
}
type DealListItemDeliveryGroup = {
    delivery_date: string, 
    positions: number[]
}
type DealListItemCat = {
    id:number, 
    name: string,
    parent_id: number | null
}
type DealItemAlert = {
    code: string, 
    label:  string
}
type DealDeliveries = {
    done: number,
    total: number
}
type DealPayments = {
    done: number,
    total: number
}
export type DealListTabs = {
    all: number,
    mine: number,
    approval: number,
    archived: number
}
export type SupplierDealListTabs = {
    all: number,
    mine: number,
    confirmation: number,
    archived: number
}
export type DealListSummary = {
    active_count: number,
    active_amount: number
}


export type DealTabFilter = 'all' | 'mine' | 'approval' | 'archived';
export type SupplierDealTabFilter = 'all' | 'mine' | 'confirmation' | 'archived';

export type DealItem = {
    approval: DealItemApproval,
    budget: number,
    budget_deviation_percent: number,
    id: number;
    number: string;
    status: DealStatus;
    rfq: DealRfq;
    coverage: DealCoverage;
    object: DealObject;
    city: string;
    responsible: DealResponsible;
    supplier: DealSupplier,

    amount: number;
    items_amount: number;
    delivery_cost: number;
    paid_amount: number;

    deliveries: DealProgress;
    delivery_groups: DealDeliveryGroup[]
    payments: DealProgress;

    is_payment_overdue: boolean;

    approved_at: string | '';
    confirmed_at: string | null;
    closed_at: string | null;
    created_at: string;

    buyer: DealBuyer;
    delivery_until: string | null;
    alerts: DealAlert[];
    rating: number | null;
    actions: string[];
    object_note: string | null;

    categories: DealCategory[];
    items: DealProductItem[];

    delivery_mode: string;
    warehouse: unknown | null;
    payment_term: DealPaymentTerm | null;

    supplier_comment: string | null;
    decline_reason: string | null;

    buyer_attachments: DealAttachment[];
    supplier_attachments: DealAttachment[];

    buyer_contacts: DealBuyerContacts;

    notes_count: number;
};



export type DealItemApproval = {
    can_decide: boolean,
    decided_at: string | null,
    id: number,
    reason: DealItemReason,
    status: DealStatus,
    steps: DealItemStep[]
}

type DealItemStep ={
    decided_at: string,
    is_cuurrent: boolean,
    member: DealItemMember, 
    position: number,
    status: string
}
type DealItemMember = {
    avatar_url: string| null,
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
type DealItemReason = {
    id: number | null,
    name: string | null,
    text: string
}

export type DealSupplier = {
    bin: string, 
    city: string,
    id: number,
    logo_url: string | null,
    name: string,
    number: string,
    rating: number | null,
    type: string
}

export type DealStatus = {
    value: string;
    label: string;
};

export type DealRfq = {
    id: number;
    number: string;
    title: string;
};

export type DealCoverage = {
    value: string;
    label: string;
};

export type DealObject = {
    id: number;
    number: string;
    type: string;
    type_label: string;
    name: string;
    display_name: string;
    city: string;
    address: string;
    map_url: string | null;
    acceptance_hours: string | null;
};

export type DealResponsible = {
    id: number;
    number: string;
    full_name: string;
    short_name: string;
    role: string;
    role_label: string;
    phone: string;
    email: string | null;
    avatar_url: string | null;
    is_me: boolean;
};

export type DealProgress = {
    done: number;
    total: number;
};

export type DealBuyer = {
    id: number;
    number: string;
    type: string;
    name: string;
    bin: string | null;
    logo_url: string | null;
    city: string;
    rating: number | null;
};

export type DealAlert = {
    code: string;
    label: string;
};

export type DealCategory = {
    id: number;
    name: string;
    parent_id: number | null;
};

export type DealProductItem = {
    id: number;
    rfq_item_id: number;
    position: number;
    name: string;
    brand: string | null;
    model: string | null;
    type: string;
    analog_name: string | null;
    requested_quantity: number;
    quantity: number;
    is_short: boolean;
    unit: DealUnit;
    price: number;
    sum: number;
    delivery_date: string | null;
};

export type DealUnit = {
    id: number;
    code: string;
    name: string;
};

export type DealDeliveryGroup = {
    positions: number[];
    delivery_date: string;
};

export type DealPaymentTerm = {
    id: number;
    name: string;
    stages: DealPaymentStage[];
};

export type DealPaymentStage = {
    percent: number;
    trigger: string;
};

export type DealAttachment = {
    id: string;
    name: string;
    mime: string;
    size: number;
    url: string;
    collection: string;
    created_at: string;
};

export type DealBuyerContacts = {
    company: DealCompanyContacts;
    responsible: DealResponsibleContacts;
};

export type DealCompanyContacts = DealBuyer & {
    phone: string | null;
    email: string | null;
    address: string | null;
    map_url: string | null;
};

export type DealResponsibleContacts = DealResponsible & {
    whatsapp: string | null;
};



export type DealDeliveriesTabResponse = {
    deliveries: DealDelivery[]
}

export type DealDelivery = {
    id: number,
    number: string, 
    type: RfqsStatus,
    status: RfqsStatus, 
    planned_date: string,
    time_from: string | null,
    time_to: string | null,
    actual_at: string | null,
    is_overdue: boolean,
    items_count: number,
    object: DealDeliveryObject,
    counterparty: DealDeliveryCounterParty,
    deal: DealDeliveryDeal,
    rfq: DealDeliveryDeal,
    rating: number | null,
    actions: [],
    object_note: string | null,
    responsible: DealDeliveryResponsible,
    warehouse: string | null,
    confirmed_at: string | null,
    dispatched_at: string | null,
    accepted_by: string | null,
    receiver: DealDeliveryReceiver,
    items: DealDeliveryItem[],
    photos: [],
    documents: [],
    comment: string | null,
    reject_reason: string | null,
    rating_comment: string | null,
    follow_up_delivery: string | null,
    parent_delivery_id: number | null
}

type DealDeliveryObject = {
    number: string,
    type: string,
    type_label: string,
    name: string,
    display_name: string,
    city: string,
    address: string,
    map_url: string | null,
    acceptance_hours: string | null
}

type DealDeliveryCounterParty  ={
    id: number,
    number: string,
    type: string,
    name: string,
    bin: string | null,
    logo_url: string | null,
    city: string,
    rating: number | null
}
type DealDeliveryDeal = {
    id: number,
    number: string
}
type DealDeliveryResponsible = {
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
type DealDeliveryReceiver = {
    id: string,
    number: string,
    full_name: string,
    short_name: string,
    role: string,
    role_label: string,
    phone: string,
    email: string | null,
    avatar_url: string | null,
    is_me: boolean,
    whatsapp: string
}
type DealDeliveryItem ={
    id: number,
    deal_item_id: number,
    position: number,
    name: string,
    model: string,
    brand: string | null,
    analog_name: string,
    unit: DealDeliveryItemUnit,
    quantity_planned: number,
    quantity_actual: number | null,
    is_short: boolean
}
type DealDeliveryItemUnit ={
    id: number,
    code: string,
    name: string
}

export type DealTabPaymentsResponse = {
    payments: DealTabPayment[],
}

export type DealTabPayment = {
    id: number,
    number: string,
    stage: number,
    trigger: RfqsStatus,
    percent: number,
    status: RfqsStatus,
    is_overdue: boolean,
    overdue_days: number,
    counterparty: DealTabPaymentCounterParty,
    deal: DealTabPaymentDeal,
    rfq: DealTabPaymentDeal,
    invoice_number: string  | null,
    invoice_issued_at: string | '',
    due_date: string | null,
    amount: number,
    paid_amount: number,
    remaining: number,
    paid_at: string | null,
    created_at: string | null,
    actions:[]

}

type DealTabPaymentCounterParty = {
    id:number,
    number: string,
    type:string,
    name: string, 
    bin: string | null,
    logo_url: string | null,
    city: string,
    rating: number | null,
}
type DealTabPaymentDeal = {
    id: number,
    number: string
}

export type DealTabDocumentsResponse = {
    documents: DealTabDocument[]
}

type DealTabDocument = {
    id: number,
    number: string,
    external_number: string | null,
    type: RfqsStatus,
    status: RfqsStatus,
    counterparty: DealTabDocumentCounterParty,
    deal: DealTabDocumentDeal,
    rfq: DealTabDocumentDeal,
    delivery: DealTabDocumentDeal,
    payment: string | null,
    files: DealTabFile[],
    issued_at: string,
    created_at: string
}
type DealTabFile = {
    collection: string, 
    created_at: string,
    id: string, 
    mime: string,
    name: string, 
    size: number,
    url: string
}


type DealTabDocumentDeal = {
    id:number,
    number: string
}

type DealTabDocumentCounterParty = {
    id: number,
    number: string,
    type: string,
    name: string,
    bin: string | null,
    logo_url: string | null,
    city: string,
    rating: number | null
}

export type SupplierDealsCount = {
    awaiting_confirmation:number,
    awaiting_payment:number,
    closed:number,
    in_progress:number
}

export type SupplierDealDrawerTabs  =  'info' | 'deliveries' | 'payments'| 'documents';


export type SupplierDealItemDrawerPaymentResponse = {
    payments: SupplierDealItemDrawerPayment[]
}
type SupplierDealItemDrawerPayment = {
    id:number, 
    number: string, 
    stage: number, 
    trigger: RfqsStatus, 
    percent: number, 
    status: RfqsStatus, 
    is_overdue: boolean,
    overdue_days: number, 
    counterparty: SupplierDealItemDrawerCounterparty, 
    deal: SupplierDealDrawerDeal,
    rfq:  SupplierDealDrawerDeal,
    invoice_number: string | null,
    invoice_issued_at: string | null,
    due_date: string | null,
    amount: number, 
    paid_amount: number, 
    remaining: number,
    paid_at: string | null, 
    created_at: string,
    actions: string[]
}
type SupplierDealDrawerDeal = {
    id: number,
    number: string
}
type SupplierDealItemDrawerCounterparty = {
    id:number, 
    number: string, 
    type: string, 
    name: string, 
    bin: string | null, 
    logo_url: string | null, 
    city: string, 
    rating: number | null
}

export type SupplierDealItemDrawerDocumentsResponse = {
    documents: SupplierDealItemDrawerDocument[]
}

type SupplierDealItemDrawerDocument = {
    id: number, 
    number: string, 
    external_number: string | null, 
    type: RfqsStatus, 
    status: RfqsStatus,
    counterparty: SupplierDealItemDrawerDocumentCounterParty, 
    deal: SupplierDealItemDocumentDeal, 
    rfq: SupplierDealItemDocumentDeal, 
    delivery: SupplierDealItemDocumentDeal,
    payment: string | null,
    files: [],
    issued_at: string, 
    created_at: string
}
type SupplierDealItemDocumentDeal = {
    id:number, 
    number: string
}
type SupplierDealItemDrawerDocumentCounterParty = {
    id:number, 
    number: string, 
    type: string, 
    name: string, 
    bin: string | null, 
    logo_url: string | null, 
    city: string, 
    rating: number | null
}