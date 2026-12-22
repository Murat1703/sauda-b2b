export type DashboardStatus = {
    value: string;
    label: string;
};

export type DashboardReference = {
    id: number;
    number: string;
};

type BuyerBreakDown = {
    without_responses: number;
    with_responses: number;
    closed_today: number;
    rejected: number;

}

export type BuyerRfqs = {
    active: number;
    on_approval: number;
    new_responses: number;
    breakdown: BuyerBreakDown
};

export type BuyerDeals = {
    active: number;
    on_approval: number;
    problem: number;

    breakdown: {
        awaiting_payment: number;
        in_progress: number;
        closed_today: number;
        rejected: number;
    };
};

export type BuyerToSign = {
    rfqs: number;
    deals: number;
};

export type DeliveryObject = {
    id: number;
    number: string;
    type: string;
    type_label: string;
    name: string;
    display_name: string;
    city: string;
    address: string;
    map_url: string | null;
    acceptance_hours: unknown;
};

export type DeliveryCounterparty = {
    id: number;
    number: string;
    type: string;
    name: string;
    bin: string | null;
    logo_url: string | null;
    city: string;
    rating: number | null;
};
export type DeliveryItemResponse = {
    delivery: DeliveryItem
}
export type DeliveryItem = {
    id: number;
    number: string;
    type: DashboardStatus;
    status: DashboardStatus;
    planned_date: string;
    time_from: string | null;
    time_to: string | null;
    actual_at: string | null;
    is_overdue: boolean;
    items_count: number;


    object: DeliveryObject;
    counterparty: DeliveryCounterparty;

    object_note: string,

    deal: DashboardReference;
    rfq: DashboardReference;

    rating: number | null;
    actions: unknown[];
};

export type BuyerDeliveriesToday = {
    summary: {
        accepted: number;
        discrepancies: number;
        on_acceptance: number;
        planned: number;
    };
    items: DeliveryItem[];
};

export type BuyerDebt = {
    summary: {
        current: number;
        issued: number;
        overdue: number;
    };

    items: BuyerDebtItem[];
};

export type BuyerDebtItem = {
    id: number;
    number: string;
    stage: number;
    trigger: DashboardStatus;
    percent: number;
    status: DashboardStatus;
    is_overdue: boolean;
    overdue_days: number;

    counterparty: DeliveryCounterparty;
    deal: DashboardReference;
    rfq: DashboardReference;

    invoice_number: string | null;
    invoice_issued_at: string | null;
    due_date: string | null;

    amount: number;
    paid_amount: number;
    remaining: number;

    paid_at: string | null;
    created_at: string;

    actions: unknown[];
};

export type BudgetTrendItem = {
    date: string;
    savings_percent: number | null;
};

export type BuyerBudget = {
    spent: number;
    planned: number;
    savings_percent: number;
    trend: BudgetTrendItem[];
};

export type DashboardEvent = {
    id: number;
    type: string;
    message: string;

    subject: {
        type: string;
        id: number;
    };

    created_at: string;
};

export type BuyerDashboardResponse = {
    rfqs: BuyerRfqs;
    deals: BuyerDeals;
    to_sign: BuyerToSign;
    deliveries_today: BuyerDeliveriesToday;
    debt: BuyerDebt;
    budget: BuyerBudget;
    events: DashboardEvent[];
};