export const queryKeys = {

    counters: ['counters'] as const,
    profile: ['profile'] as const,
    categories: ['categories'] as const,
    regions: ['regions'] as const,
    dashboard: (side: 'buyer' | 'supplier') =>
        ['dashboard', side] as const,
};