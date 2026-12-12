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
import FilterButton from '@/components/shared/ui/FilterButton';
import { ChevronDropDownIcon, FilterNewIcon, SearchIcon } from '@/components/shared/ui/icons';

export default function DealsPageList(){
    const [page, setPage] = useState(1)
    const [perPage, setPerPage] = useState(10);

    const [searchString, setSearchString] = useState('')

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
        page: page,
        q: searchString
    })


    const tabsList = tabs.map(tab => ({
        ...tab,
        count: deals?.tabs?.[tab.value] ?? 0
    }));


    if (isLoading) return <span>Загрузка...</span>
    if (isError) return <span>{error.message}</span>
    if (!deals) return


    const handlePerPageChange = (value: number) => {
        setPerPage(value);
        setPage(1);
    };
    

    const handleSearch = (value:string) => {
        setSearchString(value)
    } 



    return(
        <div className={cls.content}>
            <Tabs
                items={tabsList}
                value={activeTab}
                onChange={setActiveTab}
            />
            <FiltersList>
                <div className={cls.filtersContent}>
                    <FilterButton >
                        <FilterNewIcon />
                        <span>Сначала новые</span>
                    </FilterButton>
                    <FilterButton >
                        <span>Статусы</span>
                        <ChevronDropDownIcon />
                    </FilterButton>
                    <FilterButton >
                        <span>Поставщик</span>
                        <ChevronDropDownIcon />
                    </FilterButton>
                    <FilterButton >
                        <span>Период</span>
                        <ChevronDropDownIcon />
                    </FilterButton>
                </div>
                <div className={cls.filterSearch}>
                    <div className={cls.filterSearchBtn}>
                        <div className={cls.searchBy}>
                            <span>По № сделки</span>
                            <ChevronDropDownIcon />
                        </div>
                        <input type="text" placeholder='Поиск' className={cls.searchInput} value={searchString} onChange={(e)=>handleSearch(e.target.value)}/>
                        <SearchIcon />
                    </div>
                </div>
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