import type { TabItem } from "@/components/shared/ui/Tabs";
import { RfqsTabFilter } from "@/components/modules/types/rfqs.types";

export const rfqsFilters = [
    'all',
    'mine',
    'approval',
    'archived'
] as const;


export const tabs: TabItem<RfqsTabFilter>[] = [
    {
        value: 'all',
        label: 'Все',
    },
    {
        value: 'mine',
        label: 'Мои заявки',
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