import type { TabItem } from "@/components/shared/ui/Tabs";
import type { DeliveriesTabFilter } from "@/components/modules/types/deliveries.types";

export const deliveriesTabFilter = [
    'active',
    'archived'
] as const;

export const tabs: TabItem<DeliveriesTabFilter>[] = [
    {
        value: 'active',
        label: 'Активные',
    },
    {
        value: 'archived',
        label: 'Архивные',
    }
];