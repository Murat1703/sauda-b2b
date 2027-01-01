import type { TabItem } from "@/components/shared/ui/Tabs";
import type { RfqsDrawerFilter } from "@/components/modules/types/rfqs.types";

export const rfqsDrawerFilters = [
    'info',
    'reviews',
    'responses',
    'deals'
] as const;


export const tabs: TabItem<RfqsDrawerFilter>[] = [
    {
        value: 'info',
        label: 'Данные по заявке',
    },
    {
        value: 'reviews',
        label: 'Просмотры',
    },
    {
        value: 'responses',
        label: 'Отклики',
    },
    {
        value: 'deals',
        label: 'Сделки',
    },
];