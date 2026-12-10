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
import DealItem from './DealItem';
import Image from 'next/image';
import { CommentIcon } from '@/components/shared/ui/icons';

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

    console.log(deals)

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
                {deals.data.map((deal, index)=>(
                    <DealItem key={index}>
                        <div className={cls.left}>
                            <div className={cls.dealItemTitle}>
                                <span>{deal.number}</span>
                                <div className={cls.objectInfo}>
                                    <span>{deal.object.display_name}</span>
                                    <span>{deal.responsible.short_name}</span>
                                </div>
                                <div className={cls.dealRfqInfo}>
                                    <span>
                                        {deal.rfq.number}:{deal.rfq.title}
                                    </span>
                                    <span>
                                         {deal.coverage.label}
                                    </span>
                                </div>
                                <div className={cls.dealObjectInfo}>
                                    <div className={cls.logo}>
                                        {deal.supplier.logo_url ? 
                                        <Image src={deal.supplier.logo_url} width={16} height={16} alt={deal.supplier.name}/>: ''
                                        }
                                    </div>
                                    <span>{deal.supplier.name}</span>
                                    <CommentIcon />
                                </div>
                            </div>
                        </div>
                        <div className={cls.right}></div>
                    </DealItem>
                ))}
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