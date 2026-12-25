import type { TabItem } from "@/components/shared/ui/Tabs";
import { RfqsSupplierTabFilter } from "@/components/modules/types/rfqs.supplier.types";

export const rfqsSupplierTabFilters = [
    'all',
    'mine',
    'approval',
    'archived',
    'active',
    'invitations'
] as const;


export const tabs: TabItem<RfqsSupplierTabFilter>[] = [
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
    },
    {
        value: 'active',
        label: 'Активные',
    },
    {
        value: 'invitations',
        label: 'Приглашения',
    }
];