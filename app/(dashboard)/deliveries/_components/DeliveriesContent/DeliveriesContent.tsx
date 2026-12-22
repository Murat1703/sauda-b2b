'use client'
import Title from '@/components/shared/ui/Title'
import cls from './DeliveriesContent.module.css'
import { formatShortDate } from '@/components/shared/lib/date/formatShortDate'
import { ChevronRightIcon } from '@/components/shared/ui/icons'
import { useDeliveries, useDeliveriesSummary } from '@/components/modules/hooks/useDeliveries'
import DeliveriesList from '../DeliveriesList'
import { useQueryTab } from '@/components/modules/hooks/useQueryTab'
import { deliveriesTabFilter } from '../DeliveriesList/DeliveriesTabs.config'
import { tabs } from '../DeliveriesList/DeliveriesTabs.config'
import Pagination from '@/components/shared/ui/Pagination'
import { useState } from 'react'
import { useObjects } from '@/components/modules/hooks/useObjects'
import { formatDateToISO } from '@/components/shared/lib/date/formatDateToISO'
import { useDeliveryFilters } from '@/components/modules/hooks/useDeliveryFilters'

export default function DeliveriesContent(){

    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(12)

    const {activeTab, setActiveTab } = useQueryTab(
        'active',
        deliveriesTabFilter
    )
    const {filters, setFilter, resetFilter} = useDeliveryFilters()

    const handlePerPageChange = (value: number) => {
        setPerPage(value);
        setPage(1);
    };
    const [searchString, setSearchString] = useState('')

    const {deliveries } = useDeliveries({
        tab: activeTab,
        page:page,
        per_page: perPage,
        date_from: filters.date_from || undefined,
        date_to: filters.date_to || undefined,
        q:filters.q || undefined, 
        status: filters.status 
    });
    const {deliveriesSummary} = useDeliveriesSummary({
        date: formatDateToISO()                
    })





    const {objects} = useObjects();



    const handleSetSearchString = (value: string) =>{setSearchString(value)}

    if (deliveriesSummary.isLoading) return <span>Загрузка</span>
    if (deliveriesSummary.isError) return <span>Ошибка</span>
    if (!deliveriesSummary.data) return 

    if (deliveries.isLoading) return <span>Загрузка</span>
    if (deliveries.isError) return <span>Ошибка</span>
    if (!deliveries.data) return 

    if (objects.isLoading) return <span>Загрузка</span>
    if (objects.isError) return <span>Ошибка</span>
    if (!objects.data) return 

    const tabsList = tabs.map(tab => ({
        ...tab,
        count: deliveries.data?.tabs[tab.value] ?? 0
    }));

    const handleSetStatus = (e:React.MouseEvent<HTMLLIElement>,item:string) =>{
        e.stopPropagation();
        const nextStatuses = filters.status?.includes(item)
            ? filters.status.filter(status => status !== item)
            : [...filters.status?? [], item];

        setFilter('status',nextStatuses);
    }

    const handleRemoveStatus = (status:string) => {
        setFilter(
            'status',
            (filters.status?? []).filter(item => item !== status)
        );
    };

    const handleSetObjectId = (e:React.MouseEvent<HTMLLIElement>,id:number) =>{
        e.stopPropagation();
        const nextObjects = filters.object_id?.includes(id)
            ? filters.object_id.filter(item => item !== id)
            : [...filters.object_id?? [], id];

        setFilter('object_id',nextObjects);
    }

    const handleRemoveObject = (id:number) => {
        setFilter(
            'object_id',
            (filters.object_id?? []).filter(item => item !== id)
        );
    };

    const handleReset = () =>{
        resetFilter()
    }

    const handleSetDateFrom = (date:string) =>{
        setFilter('date_from', date)
    }
    const handleDeleteDateFrom = () =>{
        setFilter('date_from', '')
    }

    const handleSetDateTo = (date:string) =>{
        setFilter('date_to', date)
    }
    const handleDeleteDateTo = () =>{
        setFilter('date_to', '')
    }

    const handleSetToFQ = (value:string) =>{
        setFilter('q', value)
    }

    return(
        <div className={cls.deliveriesContent}>
            <Title as='h1' size='xl'>
                Поставки
            </Title>
            <div className={cls.deliveriesInfoContent}>
                <div className={cls.deliveriesCounts}>
                    <Title as='h3' size='md'>
                        Сводка на {formatShortDate(deliveriesSummary.data.summary.date)}, сегодня
                    </Title>
                    <div className={cls.deliveriesCountsList}>
                        <div className={cls.counterItem}>
                            <div className={cls.counterTitle}>
                                <Title as='h3' size='md'>
                                    {deliveriesSummary.data.summary.in_transit}
                                </Title>
                                <span>В пути</span>
                            </div>
                            <button>
                                <ChevronRightIcon />
                            </button>
                        </div>
                        <div className={cls.counterItem}>
                            <div className={cls.counterTitle}>
                                <Title as='h3' size='md'>
                                    {deliveriesSummary.data.summary.planned}
                                </Title>
                                <span>Запланировано</span>
                            </div>
                            <button>
                                <ChevronRightIcon />
                            </button>
                        </div>
                        <div className={cls.counterItem}>
                            <div className={cls.counterTitle}>
                                <Title as='h3' size='md'>
                                    {deliveriesSummary.data.summary.accepted}
                                </Title>
                                <span>Принято</span>
                            </div>
                            <button>
                                <ChevronRightIcon />
                            </button>
                        </div>
                        <div className={cls.counterItem}>
                            <div className={cls.counterTitle}>
                                <Title as='h3' size='md'>
                                    {deliveriesSummary.data.summary.discrepancies}
                                </Title>
                                <span>Расхождения  / споры</span>
                            </div>
                            <button>
                                <ChevronRightIcon />
                            </button>
                        </div>
                    </div>
                </div>
                <div className={cls.deliveriesInfoItems}>
                    <DeliveriesList tabsList={tabsList} activeTab={activeTab} setActiveTab={setActiveTab} deliveries={deliveries.data.data} searchString={searchString}
                    setSearchString={handleSetSearchString} setFilter={setFilter} setStatus={handleSetStatus} filters={filters} removeStatus={handleRemoveStatus} resetFilters={handleReset} objectsList={objects.data.data} setObject={handleSetObjectId} removeObject={handleRemoveObject} setDate={handleSetDateFrom} deleteDateFrom={handleDeleteDateFrom} setDateTo={handleSetDateTo} deleteDateTo={handleDeleteDateTo} setQ={handleSetToFQ}/>
                    <Pagination 
                        isDeliveries={true}
                        currentPage={page}
                        lastPage={deliveries?.data.last_page ?? 1}
                        perPage={perPage}
                        onPageChange={setPage}
                        onPerPageChange={handlePerPageChange}
                    />
                </div>
            </div>
        </div>
    )
}