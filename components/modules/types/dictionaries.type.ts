export type DictionariesResponse = {
    units: Unit[];
    payment_terms: PaymentTerm[];
    reasons: DictionarieReasons;
    rfq_types: DictionariesOptions[];
    object_types: DictionariesOptions[];
    document_types: DictionariesOptions[];
    roles: DictionariesOptions[];
    categories: Category[];
};

export type Unit = {
    id: number;
    code: string;
    name: string;
};

export type PaymentTerm = {
    id: number;
    name: string;
    stages: PaymentStage[];
};

export type PaymentStage = {
    percent: number;
    trigger: PaymentTrigger;
};

export type PaymentTrigger =
    | 'prepayment'
    | 'after_delivery';

export type DictionariesOptions = {
    value: string;
    label: string;
};

export type ReasonContext =
    | 'rfq_reject'
    | 'deal_reject'
    | 'response_reject'
    | 'invoice_reject'
    | 'blacklist'
    | 'delivery_reject'
    | 'deal_decline';

export type DictionarieReasons = {
    blacklist: DictionariesReason[],
    deal_decline: DictionariesReason[],
    deal_reject: DictionariesReason[],
    delivery_reject: DictionariesReason[],
    invoice_reject: DictionariesReason[],
    response_reject: DictionariesReason[],
    rfq_reject: DictionariesReason[],
}
export type DictionariesReason = {
    id: number;
    context: ReasonContext;
    name: string;
};

export type DictionariesReasons = Record<
    ReasonContext,
    DictionariesReason[]
>;

export type Category = {
    id: number;
    name: string;
    children: Category[];
};