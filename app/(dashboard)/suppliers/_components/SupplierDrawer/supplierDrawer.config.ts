import type { TabItem } from
    '@/components/shared/ui/Tabs/Tabs.types';

import type { SupplierDrawerTab } from
    './supplierDrawer.types';

export const supplierDrawerTabs: TabItem<SupplierDrawerTab>[] = [
    { label: 'О поставщике', value: 'info' },
    { label: 'Отклики', value: 'responses' },
    { label: 'Сделки', value: 'deals' }
];

export const allowedDrawerTabs = [
    'info',
    'responses',
    'deals'
] as const;