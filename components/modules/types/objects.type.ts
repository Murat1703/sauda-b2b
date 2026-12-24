import { RfqsStatus } from "./rfqs.types"

export type ObjectsResponse = {
    data: ObjectItem[],
    per_page: number,
    last_page: number,
    current_page: number,
    total: number,
}

export type ObjectItem = {
    id:number,
    number: string,
    type: string,
    type_label: string,
    name: string, 
    display_name: string,
    city: string,
    address: string,
    map_url: string | null,
    acceptance_hours: string,
    status: RfqsStatus,
    member_count: number,
    created_at: number
}


export type ObjectsParams = {
    per_page?: number,
    page?: number,
    sort?: string,
    type?: string[],
    status?: string[],
    created_from?: string,
    created_to?: string,
    only_mine?: boolean,
    q?: string
}

export type AddObjectParams ={
    type: string,
    name: string,
    city: string | null,
    address?: string,
    map_url?: string | null,
    acceptance_hours: string 
}

export type ObjectMemberResponse = {
    members: ObjectItemMember[]
}

type ObjectItemMember = {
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

export type ObjectsFilters = {
    per_page: number,
    page: number,
    sort: string,
    type: string[],
    status: string[],
    created_from: string,
    q: string,
    only_mine: boolean,
}