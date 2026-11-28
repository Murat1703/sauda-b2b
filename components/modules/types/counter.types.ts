export type Counters = {
    rfqs: number;
    approvals: number;
    chats: number;
    notifications: number;
};

export type CountersResponse = {
    counters: Counters;
};

export type CounterKey = keyof Counters;