export type SupplierCategory = {
    id: number;
    name: string;
    parent_id: number | null;
};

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