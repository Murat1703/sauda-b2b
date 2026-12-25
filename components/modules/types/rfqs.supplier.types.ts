export type RfqsSupplierResponse = {
    data: RfqsSupplierListItem[],
    current_page: number,
    last_page: number,
    per_page:number,
    total: number,
    tabs: RfqsSupplierTabs
}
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
    my_response: string | null,
    actions: string[]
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