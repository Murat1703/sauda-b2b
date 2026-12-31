export type SupplierFilter = 'all' | 'favorites' | 'blacklist';
export type SupplierDrawerFilter  =  'about' | 'responses' | 'deals';

export type GetSuppliersParams = {
    tab?: SupplierFilter;
    page?: number;
    per_page?: number;
    last_page?: number;
    total?: number;
    current_page?: number;
    worked_with?: 1 | 0;
    category_id?: number[];
    region_id?: number[] ;
    search_by?: string ;
    q?: string;
    // filters?: SupplierApiFilters;
    signal?: AbortSignal;
};

export type SupplierCategory = {
    id: number;
    name: string;
    parent_id: number | null;
};

export type SupplierResponse = {
    supplier: SupplierInfo
}
export type Supplier = {
    id: number;
    number: string;
    type: string;
    name: string;
    bin: string;
    logo_url: string | null;
    city: string;
    rating: number | null;

    categories: SupplierCategory[];
    delivery_regions: string[];

    is_favorite: boolean;
    is_blacklisted: boolean;
    notes_count: number;
    verification_status: string;
};

export type SupplierInfoStats = {
    rating: number | null;
    deals_count: number | null;
    deals_amount: number | null;
    disputes_count: number | null;
}

export type SupplierInfoRequisites ={
    bin: string | null;
    iban: string | null;
    bank_name: string | null;
    bik: string | null;
    owner_name: string | null;
}
export type SupplierInfoContacts ={
    phone: string | null;
    whatsapp: string | null;
    telegram: string | null;
    email: string | null;
    address: string | null;
    map_url: string | null;
    website: string | null;
}

export type SupplierInfo = {
    id: number,
    number: string,
    type: string,
    name: string,
    bin: string | null, 
    logo_url: string | null, 
    city: string,
    rating: number | null,
    categories: SupplierCategory[],
    delivery_regions: string[],
    is_favorite: boolean,
    is_blacklisted: boolean,
    notes_count: number,
    verification_status: string, 
    stats: SupplierInfoStats,
    registered_at: string,
    days_on_platform: number,
    has_own_delivery: boolean,
    requisites: SupplierInfoRequisites,
    contacts: SupplierInfoContacts,
    about: string | null,
    attachments: string[],
    blacklist_reason: SupplierBlackListReason
}

type SupplierBlackListReason = {
    id: number | null;
    name: string | null;
    text: string | null;
}
export type SupplierTabs = Record<SupplierFilter, number>;

export type SuppliersResponse = {
    data: Supplier[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    tabs: SupplierTabs;
};

export type SupplierFilters = {
    per_page: number, 
    page: number,
    worked_with: 1 | 0;
    category_id: number[];
    region_id: number[] ;
    search_by: string;
    q: string;
};

export type SupplierApiFilters = Omit<
    SupplierFilters,
    'worked_with'
> & {
    worked_with?: 0 | 1;
};

export type SuppliersInvite = {
    company_name: string,
    email: string
}
export type SupplierBlackListReasonParams = {
   reason_text:string
}