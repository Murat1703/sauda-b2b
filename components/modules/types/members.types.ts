import { RfqsStatus } from "./rfqs.types"

export type MembersResponse = {
    members: MemberItem[]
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
    objects: [],
    contacts: [],
    created_at: string,
    company: MemberItemCompany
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

