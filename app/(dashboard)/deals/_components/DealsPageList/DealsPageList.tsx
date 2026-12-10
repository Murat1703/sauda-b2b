'use client'
import Tabs from '@/components/shared/ui/Tabs'
import cls from './DealsPageList.module.css'
import { useQueryTab } from '@/components/modules/hooks/useQueryTab';
import { dealTabFilter } from './deals.tabs.config';
import { tabs } from './deals.tabs.config';
import { useDeals } from '@/components/modules/hooks/useDeals';
import FiltersList from '@/app/(dashboard)/suppliers/_components/SupplierItem/_components/FiltersList';
import Pagination from '@/components/shared/ui/Pagination';
import { useState } from 'react';
import DealsList from './DealsList';

export default function DealsPageList(){
    const [page, setPage] = useState(1)
    const [perPage, setPerPage] = useState(10)

    const { activeTab, setActiveTab } = useQueryTab(
        'all',
        dealTabFilter,
    );

    const {
        deals: {
            data: deals,
            isLoading,
            isError,
            error
        }
    } = useDeals({
        tab: activeTab,
        per_page: perPage,
        page: page
    })


    const tabsList = tabs.map(tab => ({
        ...tab,
        count: deals?.tabs?.[tab.value] ?? 0
    }));


    if (isLoading) return <span>Загрузка...</span>
    if (isError) return <span>{error.message}</span>
    if (!deals) return

    console.log(deals.data)

    const handlePerPageChange = (value: number) => {
        setPerPage(value);
        setPage(1);
    };




    return(
        <div className={cls.content}>
            <Tabs
                items={tabsList}
                value={activeTab}
                onChange={setActiveTab}
            />
            <FiltersList>
                Filters
            </FiltersList>
            <ul className={cls.items}>
                <DealsList dealsData={deals}/>
            </ul>
            <Pagination 
                currentPage={page}
                lastPage={deals.last_page ?? 1}
                perPage={perPage}
                onPageChange={setPage}
                onPerPageChange={handlePerPageChange}
            />
        </div>
    )
}