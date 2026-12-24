export type CompanyResponse = {
    company: CompanyItem
}

export type CompanyItem = {
    id: number;
    number: string;
    type: 'buyer' | 'supplier';
    name: string;
    bin: string | null;
    logo_url: string | null;
    city: string;
    rating: number | null;
    legal_address: string | null;
    actual_address: string | null;
    map_url: string | null;
    about: string | null;
    iban: string | null;
    bank_name: string | null;
    bik: string | null;
    owner_name: string | null;
    phone: string | null;
    whatsapp: string | null;
    telegram: string | null;
    email: string | null;
    website: string | null;
    work_schedule: string | null;
    delivery_regions: string[];
    has_own_delivery: boolean;
    verification_status: string;
    categories: [];
    created_at: string;
}

