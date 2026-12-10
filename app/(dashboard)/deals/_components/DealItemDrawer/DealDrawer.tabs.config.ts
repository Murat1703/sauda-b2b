import type { TabItem } from
    '@/components/shared/ui/Tabs/Tabs.types';

import type { DealDrawerTabItem } from './DealDrawer.types';

export const dealDrawerTabsList: TabItem<DealDrawerTabItem>[] = [
    { label: 'Данные по сделке', value: 'info' },
    { label: 'Поставки', value: 'deliveries' },
    { label: 'Оплаты', value: 'payments' },
    { label: 'Документы', value: 'documents' }
];

export const dealDrawerAllowedTabs = [
    'info',
    'deliveries',
    'payments',
    'documents'
] as const;