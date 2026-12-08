import type { TabItem } from "@/components/shared/ui/Tabs";
import { ApprovalTabFilter} from "@/components/modules/types/approvals.types";

export const approvalFilters = [
    'pending',
    'rejected',
] as const;


export const tabs: TabItem<ApprovalTabFilter>[] = [
    {
        value: 'pending',
        label: 'На согласовании',
    },
    {
        value: 'rejected',
        label: 'Отклоненные',
    }
];