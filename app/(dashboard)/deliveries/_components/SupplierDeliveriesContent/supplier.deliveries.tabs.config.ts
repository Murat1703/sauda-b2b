import type { TabItem } from "@/components/shared/ui/Tabs";
import { DeliveriesSupplierTab } from "@/components/modules/types/deliveries.supplier.types";

export const deliveriesTabFilter = [
    'active',
    'archived'
] as const;

export const tabs: TabItem<DeliveriesSupplierTab>[] = [
    {
        value: 'active',
        label: 'Активные',
    },
    {
        value: 'archived',
        label: 'Архивные',
    }
];