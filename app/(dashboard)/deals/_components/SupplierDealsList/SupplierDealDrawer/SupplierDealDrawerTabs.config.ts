import type { TabItem } from "@/components/shared/ui/Tabs";
import { SupplierDealDrawerTabs } from "@/components/modules/types/deals.types";

export const supplierDrawerTabs = [
    'info',
    'deliveries',
    'payments',
    'documents'
] as const;

export const tabs: TabItem<SupplierDealDrawerTabs>[] = [
    {
        value: 'info',
        label: 'Данные по заявке',
    },
    {
        value: 'deliveries',
        label: 'Поставки',
    },
    {
        value: 'payments',
        label: 'Оплаты',
    },
    {
        value: 'documents',
        label: 'Документы',
    },
];