'use client'
import Title from '@/components/shared/ui/Title'
import cls from './DeliveriesContent.module.css'
import { formatShortDate } from '@/components/shared/lib/date/formatShortDate'
import { ChevronRightIcon, ChevronRightWhiteIcon } from '@/components/shared/ui/icons'
import { useDeliveries } from '@/components/modules/hooks/useDeliveries'
import DeliveriesList from '../DeliveriesList'
import { useQueryTab } from '@/components/modules/hooks/useQueryTab'
import { deliveriesTabFilter } from '../DeliveriesList/DeliveriesTabs.config'
import { tabs } from '../DeliveriesList/DeliveriesTabs.config'

export default function DeliveriesContent(){

    const {activeTab, setActiveTab } = useQueryTab(
        'active',
        deliveriesTabFilter
    )

    const {deliveries } = useDeliveries({
        tab: activeTab
    });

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
                                    asdf
                                </Title>
                                <span>В пути</span>
                            </div>
                            <button>
                                <ChevronRightIcon />
                            </button>

                        </div>
                    </div>
                </div>
                <div className={cls.deliveriesInfoItems}>
                    <DeliveriesList tabsList={tabsList} activeTab={activeTab} setActiveTab={setActiveTab} deliveries={deliveries.data.data}/>
                </div>
            </div>
        </div>
    )
}