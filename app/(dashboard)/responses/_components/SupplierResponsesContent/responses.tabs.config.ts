import type { TabItem } from "@/components/shared/ui/Tabs";
import { SupplierResponseTabFilters } from "@/components/modules/types/responses.types";

export const supplierResponsesTabs = [
    'active',
    'archived',
] as const;


export const tabs: TabItem<SupplierResponseTabFilters>[] = [
    {
        value: 'active',
        label: 'Активные',
    },
    {
        value: 'archived',
        label: 'Архивные',
    }
];