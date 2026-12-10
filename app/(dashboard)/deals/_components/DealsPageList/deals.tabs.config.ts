import type { TabItem } from "@/components/shared/ui/Tabs";
import type{ DealTabFilter } from "@/components/modules/types/deals.types";

export const dealTabFilter = [
    'all',
    'mine',
    'approval',
    'archived'
] as const;

export const tabs: TabItem<DealTabFilter>[] = [
    {
        value: 'all',
        label: 'Все',
    },
    {
        value: 'mine',
        label: 'Мои сделки',
    },
    {
        value: 'approval',
        label: 'На согласовании',
    },
    {
        value: 'archived',
        label: 'Архивные',
    }
];