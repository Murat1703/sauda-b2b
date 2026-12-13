'use client'
import Title from '@/components/shared/ui/Title'
import cls from './DeliveriesContent.module.css'
import { formatShortDate } from '@/components/shared/lib/date/formatShortDate'
import { ChevronRightIcon } from '@/components/shared/ui/icons'
import { useDeliveries } from '@/components/modules/hooks/useDeliveries'
import DeliveriesList from '../DeliveriesList'
import { useQueryTab } from '@/components/modules/hooks/useQueryTab'
import { deliveriesTabFilter } from '../DeliveriesList/DeliveriesTabs.config'
import { tabs } from '../DeliveriesList/DeliveriesTabs.config'
import Pagination from '@/components/shared/ui/Pagination'
import { useState } from 'react'

export default function DeliveriesContent(){

    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(12)

    const {activeTab, setActiveTab } = useQueryTab(
        'active',
        deliveriesTabFilter
    )
    const handlePerPageChange = (value: number) => {
        setPerPage(value);
        setPage(1);
    };
    const [searchString, setSearchString] = useState('')

    const {deliveries } = useDeliveries({
        tab: activeTab,
        page:page,
        per_page: perPage,
        q:searchString
    });


    const handleSetSearchString = (value: string) =>
        setSearchString(value)

    if (deliveries.isLoading) return <span>Загрузка</span>
    if (deliveries.isError) return <span>Ошибка</span>
    if (!deliveries.data) return 

    console.log(deliveries.data)


    const tabsList = tabs.map(tab => ({
        ...tab,
        count: deliveries.data?.tabs[tab.value] ?? 0
    }));


    return(
        <div className={cls.deliveriesContent}>
            <Title as='h1' size='xl'>
                Поставки
            </Title>
            <div className={cls.deliveriesInfoContent}>
                <div className={cls.deliveriesCounts}>
                    <Title as='h3' size='md'>
                        Сводка на {formatShortDate(new Date)}, сегодня
                    </Title>
                    <div className={cls.deliveriesCountsList}>
                        <div className={cls.counterItem}>
                            <div className={cls.counterTitle}>
                                <Title as='h3' size='md'>
                                    2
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
                                    5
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
                                    3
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
                                    2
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
                    setSearchString={handleSetSearchString}/>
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