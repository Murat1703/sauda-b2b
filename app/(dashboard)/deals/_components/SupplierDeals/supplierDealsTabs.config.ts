import type { TabItem } from "@/components/shared/ui/Tabs";
import type{ SupplierDealTabFilter } from "@/components/modules/types/deals.types";

export const dealTabFilter = [
    'all',
    'mine',
    'confirmation',
    'archived'
] as const;

export const tabs: TabItem<SupplierDealTabFilter>[] = [
    {
        value: 'all',
        label: 'Все',
    },
    {
        value: 'mine',
        label: 'Мои сделки',
    },
    {
        value: 'confirmation',
        label: 'На согласовании',
    },
    {
        value: 'archived',
        label: 'Архивные',
    }
];