import { RfqsStatus } from "./rfqs.types"

export type MembersResponse = {
    data: MemberItem[],
    current_page: number,
    last_page: number,
    per_page: number,
    total: number
}

export type MemberItemResponse = {
    member: MemberItem
}

export type MemberItem = {
    id: number, 
    number: string,
    full_name: string,
    short_name: string,
    role: string,
    role_label: string,
    phone: string,
    email: string | null,
    avatar_url: string,
    is_me: boolean,
    last_name: string,
    first_name: string,
    middle_name: string | null,
    status: RfqsStatus,
    all_objects: boolean,
    objects: MemberItemObject[],
    contacts: [],
    created_at: string,
    company: MemberItemCompany
}
type MemberItemObject = {
    id:number, 
    name: string,
    display_name: string
}
export type MemberItemCompany = {
    id: number,
    number: string,
    type: string,
    name: string,
    bin: string,
    logo_url: string | null,
    city: string, 
    rating: number | null
}

export type MemberParams = {
    per_page?: number,
    page?: number,
    sort? : string,
    role?: string[],
    object_id?: number[],
    status?: string[],
    created_from?: string,
    q?: string
}

export type MembersFilters = {
    per_page: number,
    page: number,
    sort : string,
    role: string[],
    object_id: number[],
    status: string[],
    created_from: string,
    q: string
}

export type MemberForm = {
    last_name: string;
    first_name: string;
    middle_name: string;
    phone: string;
    role: string;
    objects: number[];
}
export type MemberStatus = {
    status: 'active' | 'blocked'
}
export type MemberEditForm = MemberForm & Partial<MemberStatus>;