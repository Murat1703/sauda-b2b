'use client'

import Tabs from '@/components/shared/ui/Tabs'
import cls from './ApprovalsPageList.module.css'
import { useQueryTab } from '@/components/modules/hooks/useQueryTab';
import { approvalFilters, tabs } from '../ApprovalsPageContent/approval.tabs.config';
import { useApprovals } from '@/components/modules/hooks/useApprovals';
import { act } from 'react';
import ApprovalsRfqsList from '../ApprovalsRfqsList';
import ApprovalsDealsList from '../ApprovalsDealsList/ApprovalsDealsList';

export default function ApprovalsPageList(){



    const { activeTab, setActiveTab } = useQueryTab(
        'pending',
        approvalFilters,
    );
    const {approvals} = useApprovals({
        tab: activeTab
    })

    const approvalsTabs = tabs.map(tab => ({
        ...tab,
        count: approvals?.data?.tabs?.[tab.value] ?? 0
    }));

    if (!approvals.data) return
    console.log(approvals.data)


    return(
        <div className={cls.approvalsPageList}>
            <Tabs 
                items={approvalsTabs}
                value={activeTab}
                onChange={setActiveTab}
            />
            <div className={cls.listContent}>
                <ApprovalsRfqsList rfqs={approvals.data.rfqs}/>
                <ApprovalsDealsList deals={approvals.data.deals}/>
            </div>

        </div>
    )
}