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
import { useRfqsFilters } from '@/components/modules/hooks/useRfqsFilters'

export default function RfqsInfo(){


    const {
        filters,
        setFilter,
        setFilters,
        resetFilters
    } = useRfqsFilters();

    console.log('filters', filters)

    const [perPage, setPerPage] = useState(10);
    const [page, setPage] = useState(1);


  const { activeTab, setActiveTab } = useQueryTab(
        'all',
        rfqsFilters,
  );

    const {rfqs} = useRfqs({
        tab: activeTab,
        per_page: filters.per_page,
        page: filters.page
    })


    if (!rfqs.data) return

    const rfqsTabs = tabs.map(tab => ({
        ...tab,
        count: rfqs?.data?.tabs?.[tab.value] ?? 0
    }));

    console.log('rfqs, rfqsIUnfo',rfqs.data)

    // const handlePerPageChange = (value: number) => {
    //     setPerPage(value);
    //     setFilter('per_page', value)
    //     setPage(1);
    // };



    return(
        <div className={cls.rfqsInfo}>
            <div className={cls.rfqsInfoInner}>
                <Tabs 
                    items={rfqsTabs}
                    value={activeTab}
                    onChange={setActiveTab}
                />
                <RfqsList rfqsList={rfqs.data.data}/>
            </div>
            <Pagination 
                currentPage={filters.page}
                lastPage={rfqs?.data.last_page ?? 1}
                perPage={filters.per_page}
                onPageChange={value => setFilter('page', value)}
                onPerPageChange={value => setFilter('per_page', value)}
            />
        </div>
    )
}