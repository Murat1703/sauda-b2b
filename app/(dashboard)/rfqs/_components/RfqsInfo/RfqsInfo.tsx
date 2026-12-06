'use client'

import Tabs from '@/components/shared/ui/Tabs'
import cls from './RfqsInfo.module.css'
import type { RfqsResponse } from '@/components/modules/types/rfqs.types'
import { tabs, rfqsFilters } from '../../rfqs.config'
import { useQueryTab } from '@/components/modules/hooks/useQueryTab'
import { useRfqs } from '@/components/modules/hooks/useRfqs'
import RfqsList from '../RfqsList'
import Pagination from '@/components/shared/ui/Pagination'
import { useState } from 'react'

export default function RfqsInfo(){

  const [perPage, setPerPage] = useState(10);
  const [page, setPage] = useState(1);


  const { activeTab, setActiveTab } = useQueryTab(
        'all',
        rfqsFilters,
  );

    const {rfqs } = useRfqs({
        tab: activeTab,
        per_page: perPage,
        page: page
    })

    if (!rfqs.data) return

    const rfqsTabs = tabs.map(tab => ({
        ...tab,
        count: rfqs?.data?.tabs?.[tab.value] ?? 0
    }));

    console.log('rfqs, rfqsIUnfo',rfqs.data)

    const handlePerPageChange = (value: number) => {
        setPerPage(value);
        setPage(1);
    };



    return(
        <div className={cls.rfqsInfo}>
            <Tabs 
                items={rfqsTabs}
                value={activeTab}
                onChange={setActiveTab}
            />
            <RfqsList rfqsList={rfqs.data.data}/>
            <Pagination 
                currentPage={page}
                lastPage={rfqs?.data.last_page ?? 1}
                perPage={perPage}
                onPageChange={setPage}
                onPerPageChange={handlePerPageChange}
            />
        </div>
    )
}