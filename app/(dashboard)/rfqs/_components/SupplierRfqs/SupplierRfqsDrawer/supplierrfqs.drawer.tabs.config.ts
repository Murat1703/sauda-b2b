import type { TabItem } from "@/components/shared/ui/Tabs";
import { RfqsSupplierDrawerRfqsTabFilter} from "@/components/modules/types/rfqs.supplier.types";

export const rfqsSupplierDrawerTabFilters = [
    'info',
    'responses',
] as const;


export const tabs: TabItem<RfqsSupplierDrawerRfqsTabFilter>[] = [
    {
        value: 'info',
        label: 'Данные по заявке',
    },
    {
        value: 'responses',
        label: 'Отклики',
    }
];