import { DeliveryGroupItem, Unit } from "./responses.types"

    export type RfqsResponse = {
        data: RfqsItem[],
        current_page: number,
        last_page: number, 
        per_page: number,
        total: number,
        tabs: RfqsTabsCounts,
    }

    export type RfqsTabsCounts = {
        all: number,
        mine: number,
        approval: number,
        archived: number
    }

    export type RfqsItemResponse = {
        rfq: RfqsItem
    }

    export type RfqsItem = { 
        id: number,
        number: string,
        title: string,
        status: RfqsStatus,
        is_private: boolean,
        object: RfqsObject | null,
        city: string,
        categories: RfqsCategory[],
        delivery_mode: string,
        summary_mode: string,
        contact_email: string,
        summary_days: number,
        budget: number,
        published_at: string,
        responses_until: string,
        days_left: number | null,
        created_at: string,
        responsible: RfqsResponsible,
        approval: RfqsApproval,
        items: RfqTableItems[] | null,  
        can_decide: boolean,
        reason: string | null, 
        supplier: RfqsSupplier,      
        type: RfqsStatus,   
        stats: RfqsStats,
        deals: RfqsDeal[],
        actions: string[],
        creator: RfqsItemCreator,
        results_at: string,
        delivery_until: string,
        payment_mode: string,
        payment_term: PaymentTerm,
        attachments: RfqsAttachment[]
    }

    export type RfqsAttachment = {
        collection:string,
        created_at: string,
        id:string,
        mime: string,
        name: string,
        size: number,
        url: string
    }

    export type PaymentTerm = {
        id:number,
        name: string,
        stages: PaymentStage[]
    }
    export type PaymentStage = {
        percent: number, 
        trigger: string
    }

    export type RfqTableItems = {
        brand: string,
        id:number,
        id_deal:number,
        model: string,
        name: string,
        position: number,
        quantity: number,
        remaining: number,
        reserved: number,
        status: string | null,
        status_label: string,
        unit: RfqUnit
    }
    export type RfqUnit = {
        code: string, 
        id: number,
        name: string
    }

    export type RfqsItemCreator = {
        avatar_url: string,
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

    export type RfqsApproval = {
        can_decide: boolean,
        decided_at: string | null, 
        id: number, 
        reason: string | null, 
        status: RfqsStatus,
        steps: RfqsApprovalStep[] | null
    }
    
    export type RfqsApprovalStep = {
        decided_at: null | string,
        is_current: boolean,
        member: RfqsApprovalStepMember,
        position: number,
        status: string
    }
    export type RfqsApprovalStepMember = {
        avatar_url: string | null,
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
    export type RfqsStatus = {
        value: string,
        label: string
    }

    export type RfqsObject = {
        id: number,
        number: string,
        type: string,
        type_label: string,
        name: string,
        display_name: string,
        city: string,
        address: string,
        map_url: string | null,
        acceptance_hours: string

    }

    export type RfqsCategory = {
        id: number,
        name: string,
        parent_id: number | null
    }

    export type RfqsResponsible = {
        id: number,
        number: string,
        full_name: string,
        short_name: string,
        role: string,
        role_label: string,
        phone: string,
        email: string | null,
        avatar_url: string | null,
        is_me: boolean,
    }

    export type RfqsStats = {
        responses_count: number,
        new_responses_count: number,
        views_count: number,
        participants_count: number
    }

    export type RfqsDeal = {
        id: number,
        number: string,
        status: RfqsStatus,
        supplier: RfqsSupplier
    }

    export type RfqsSupplier = {
        id: number,
        number: string,
        type: string,
        name: string,
        bin: string,
        logo_url: string | null,
        city: string,
        rating: number | null
    }
    
    export type RfqsTabFilter = 'all' | 'mine' | 'approval' | 'archived';

    export type RfqsParams = {
        signal?: AbortSignal,
        per_page?: number,
        page?: number,
        tab?: RfqsTabFilter,
        sort?: string,
        status?: string[],
        object_id?: number[],
        category_id?: number[],
        responsible_id?: number[],
        city?: number[],
        participation?: 'none' | 'draft' | 'responded',
        favorites?: boolean,
        created_from?: string,
        created_to?: string,
        search_by?:string,
        q?: string
    }

    export type RfqsFilters ={
        per_page: number, 
        page: number,
        q: string,
        sort: string,
        status: string[],
        object_id: number[],
        category_id: number[],
        responsible_id: number[],
        created_from: string,
        created_to: string,
        search_by: string,
    }

    export type RfqsDrawerFilter  =  'info' | 'reviews' | 'responses' | 'deals';

    export type RfqsViewsParams = {
        current_page?: number,
        last_page?: number,
        per_page?: number,
        total?: number,
        total_compaines?: number
    }

    export type RfqsViewsResponse = {
        current_page: number,
        data: RfqsViews[],
        last_page: number,
        per_page: number,
        total: number,
        total_compaines: number
    }

    export type RfqsResponseTabResponse = {
        budget: number,
        responses: RfqsResponsesItem[]
    }

    export type RfqsResponsesItem = {
        id: number,
        rfq_id: number,
        rfq_number: string,
        number: number,
        status: RfqsStatus,
        supplier: RfqsResponsesSupplierResponse,
        author: RfqsResponsesAuthor,
        items_count: number,
        rfq_items_count: number,
        items_total: number,
        delivery_cost: number,
        total: number,
        submitted_at: string,
        updated_at: string

    }

    export type RfqsResponsesAuthor = {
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

    export type RfqsResponsesSupplierResponse = {
        id: number,
        number: string,
        type: string,
        name: string,
        bin: string | null, 
        logo_url: string | null,
        city: string,
        rating: number | null
    }

    export type RfqsViews = {
        is_favorite: boolean,
        supplier: RfqsViewSupplier,
        viewed_at: string,
        viewed_on: string
    }

    export type RfqsViewSupplier = {
        bin: string,
        city: string,
        id: number,
        logo_url: string | null,
        name: string,
        number: string,
        rating: number,
        type: string
    }

export type RfqItemComparisonResponse = {
    rfq: RfqItemComparisonRfq,
    items: RfqItemComparisonItem[],
    columns: RfqItemComparisonColumn[]
}
type RfqItemComparisonColumn = {
    cells: RfqComparisonItemCell[],
    delivery_groups: DeliveryGroupItem[],
    is_best_total: boolean,
    payment_term: PaymentTerm,
    response: RfqItemComparisonColumnReponse,
}

type RfqItemComparisonColumnReponse = {
    id: number,
    rfq_id: number,
    rfq_number: string,
    number: number,
    status: RfqsStatus,
    supplier: RfqItemComparisonSupplier,
    author: RfqItemComparisonAuthor,
    items_count: number,
    rfq_items_count: number,
    items_total: number,
    delivery_cost: number,
    total: number,
    submitted_at: string,
    updated_at: string,
    payment_term: PaymentTerm,
    delivery_groups: DeliveryGroupItem[], 
    is_best_total: boolean,
    cells: RfqComparisonItemCell[]
}

export type RfqItemComparisonSupplier = {
    id:number,
    number: string,
    type: string,
    name: string,
    bin: string | null,
    logo_url: string | null,
    city: string,
    rating: number | number
}

export type RfqItemComparisonAuthor = {
    id:number,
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

export type RfqComparisonItemCell = {
    rfq_item_id: number,
    availability: string,
    analog_name: string | null,
    quantity: number,
    is_short: boolean,
    price: number,
    sum: number,
    is_best_price: boolean,
    delivery_date: string
}

export type RfqItemComparisonRfq = {
    id: number,
    number: string,
    title: string
}

type RfqItemComparisonItem = {
    id: number, 
    position: number,
    name: string,
    brand: string | null,
    model: string,
    quantity: number,
    unit: Unit,
}


export type RfqsSupplierItemResponse = {
    rfq: RfqsSupplierItemRfq
}

type RfqsSupplierItemRfq = {
    id:number, 
    number: string, 
    title: string, 
    status:RfqsStatus, 
    is_private: boolean,
    object: [],
    city: string, 
    categories: [],
    summary_mode: string, 
    published_at: string,
    reponses_until: string,
    days_left: number,
    created_at: string,
    buyer: [],
    
}

export type RfqItemDealsResponse = {
    deals: RfqItemDeal[]
}

type RfqItemDeal = {
    id:number, 
    number: string, 
    status: RfqsStatus,
    supplier: RfqItemDealSupplier
}

type RfqItemDealSupplier = {
    id:number, 
    number: string, 
    type: string, 
    name: string, 
    bin: string | null,
    logo_url: string | null,
    city: string, 
    rating: number | null
}