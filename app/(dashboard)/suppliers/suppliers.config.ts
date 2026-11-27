import type { TabItem } from "@/components/shared/ui/Tabs";
import { SupplierFilter } from "./suppliers.types";

export const supplierFilters = [
    'all',
    'favorites',
    'blacklist',
] as const;


export const tabs: TabItem<SupplierFilter>[] = [
    {
        value: 'all',
        label: 'Все',
    },
    {
        value: 'favorites',
        label: 'Избранные',
    },
    {
        value: 'blacklist',
        label: 'Чёрный список',
    },
];