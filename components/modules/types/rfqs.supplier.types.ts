import { RfqsStatus } from "./rfqs.types";

export type RfqsSupplierResponse = {
    data: RfqsSupplierListItem[],
    current_page: number,
    last_page: number,
    per_page:number,
    total: number,
    tabs: RfqsSupplierTabs
}


export type RfqsSupplierRfqsTabFilter =  'archived' | 'active' 

export type RfqsSupplierDrawerRfqsTabFilter =  'info' | 'responses' 

export type RfqsSupplierTabFilter = 'all' | 'mine' | 'approval' | 'archived' | 'active' | 'invitations';
export type RfqsSupplierFilters = {
    per_page: number | 10, 
    page: number | 1,
    tab: string,
    sort: string,
    status: string[],
    object_id: number[],
    category_id: number[],
    city: string[],
    participation: string,
    favorites: boolean,
    created_from: string,
    created_to: string,
    search_by: string,
    q: string
}

export type RfqsSupplierParams = {
    per_page: number | 10, 
    page: number | 1,
    tab?: RfqsSupplierTabFilter,
    sort?: string,
    status?: string[],
    object_id?: number[],
    category_id?: number[],
    city?: string[],
    participation?: string,
    favorites?: boolean,
    created_from?: string,
    created_to?: string,
    search_by?: string,
    q?: string
}
export type RfqsSupplierListItem= {
    id: number,
    number: string,
    title: string,
    status: RfqsSupplierStatus,
    is_private: boolean,
    object: RfqsSupplierListItemObject,
    city: string,
    categories: RfqsSupplierListItemCategory[],
    summary_mode: string,
    published_at: string,
    responses_until: string,
    days_left: number,
    created_at: string,
    buyer: RfqsSupplierListItemBuyer,
    is_invited: boolean,
    is_favorite: boolean,
    notes_count: number,
    views_count: number,
    my_response: RfqsSupplierListItemMyResponse | null,
    actions: string[]
}
type RfqsSupplierListItemMyResponse = {
    author: RfqsSupplierListItemMyResponseAuthor,
    id: number,
    number: number, 
    status: RfqsStatus,
    updated_at: string
}
type RfqsSupplierListItemMyResponseAuthor = {
    avatar_url: string | null,
    email: string | null, 
    full_name: string, 
    id: number, 
    is_me:boolean, 
    number: string, 
    phone: string, 
    role: string, 
    role_label: string, 
    short_name: string
}
export type RfqsSupplierListItemBuyer = {
    id: 1,
    number: string,
    type: string,
    name:string,
    bin: string |  null,
    logo_url: string | null,
    city: string ,
    rating: number | null
}
export type RfqsSupplierListItemCategory = {
    id: number,
    name: string,
    parent_id: number | null
}
export type RfqsSupplierStatus = {
    value: string,
    label: string
}

type RfqsSupplierListItemObject = {
    id: number,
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
type RfqsSupplierTabs ={
    active: number,
    archived: number,
    invitations: number
}

export type SupplierRfqItemResponse = {
    rfq: SupplierRfqDetail;
};

export type SupplierRfqDetail = {
    id: number;
    number: string;
    title: string;
    status: SupplierRfqStatus;
    is_private: boolean;
    object: SupplierRfqObject;
    city: string;
    categories: SupplierRfqCategory[];
    summary_mode: string;
    published_at: string | null;
    responses_until: string | null;
    days_left: number | null;
    created_at: string;

    buyer: SupplierRfqBuyer;

    is_invited: boolean;
    is_favorite: boolean;
    notes_count: number;
    views_count: number;
    my_response: Record<string, unknown> | null;
    actions: string[];

    type: SupplierRfqStatus;
    object_note: string | null;
    summary_days: number;
    auto_extend: boolean;
    summarizing_at: string | null;
    results_at: string | null;
    comment: string | null;

    delivery_mode: string;
    delivery_until: string | null;

    payment_mode: string;
    payment_term: SupplierRfqPaymentTerm | null;

    items: SupplierRfqPosition[];
    attachments: SupplierRfqAttachment[];
    responsible: SupplierRfqResponsible;

    contact_phone: string | null;
    contact_email: string | null;

    responses: unknown[];
};

export type SupplierRfqStatus = {
    value: string;
    label: string;
};

export type SupplierRfqObject = {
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

export type SupplierRfqCategory = {
    id: number;
    name: string;
    parent_id: number | null;
};

export type SupplierRfqBuyer = {
    id: number;
    number: string;
    type: string;
    name: string;
    bin: string | null;
    logo_url: string | null;
    city: string;
    rating: number | null;
};

export type SupplierRfqPaymentTerm = {
    id: number;
    name: string;
    stages: SupplierRfqPaymentStage[];
};

export type SupplierRfqPaymentStage = {
    percent: number;
    trigger: string;
};

export type SupplierRfqPosition = {
    id: number;
    position: number;
    name: string;
    brand: string | null;
    model: string | null;
    quantity: number;
    unit: SupplierRfqUnit;
};

export type SupplierRfqUnit = {
    id: number;
    code: string;
    name: string;
};


export type SupplierRfqAttachment = {
    id: string;
    name: string;
    mime: string;
    size: number;
    url: string;
    collection: string;
    created_at: string;
};

export type SupplierRfqResponsible = {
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