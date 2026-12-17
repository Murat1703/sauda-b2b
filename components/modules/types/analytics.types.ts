export type AnalyticsPeriod = {
    value: string;
    from: string | null;
    to: string | null;
};

export type Period = 'all' | 'year' | 'month' | 'custom';

export type AnalyticFilter = {
    period: Period;
    from: string | null;
    to: string | null;
};

export type AnalyticsDealObject = {
    name: string;
    amount: number;
    share: number;
};

export type AnalyticsDeals = {
    total_amount: number;
    closed_count: number;
    by_object: AnalyticsDealObject[];
};

export type AnalyticsBudgetTrend = {
    date: string;
    savings_percent: number | null;
};

export type AnalyticsBudget = {
    spent: number;
    planned: number;
    savings_percent: number;
    trend: AnalyticsBudgetTrend[];
};

export type AnalyticsSupplier = {
    id: number;
    name: string;
};

export type AnalyticsSupplierItem = {
    supplier: AnalyticsSupplier;
    amount: number;
    count: number;
};

export type AnalyticsTopSuppliers = {
    by_amount: AnalyticsSupplierItem[];
    by_count: AnalyticsSupplierItem[];
    other_amount: number;
};

export type AnalyticsCategory = {
    name: string;
    count: number;
};

export type AnalyticsPlanFact = {
    object: string;
    required_percent: number;
    in_deals_percent: number;
    accepted_percent: number;
};

export type AnalyticsDeliveryDiscipline = {
    on_time_percent: number;
    late_percent: number;
    discrepancies_percent: number;
};

export type AnalyticsResponse = {
    period: AnalyticsPeriod;
    deals: AnalyticsDeals;
    budget: AnalyticsBudget;
    top_suppliers: AnalyticsTopSuppliers;
    top_categories: AnalyticsCategory[];
    plan_fact: AnalyticsPlanFact[];
    delivery_discipline: AnalyticsDeliveryDiscipline;
};