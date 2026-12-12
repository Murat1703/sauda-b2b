'use client'
import Title from '@/components/shared/ui/Title'
import cls from './DeliveriesContent.module.css'
import { formatShortDate } from '@/components/shared/lib/date/formatShortDate'
import { ChevronRightIcon, ChevronRightWhiteIcon } from '@/components/shared/ui/icons'
import { useDeliveries } from '@/components/modules/hooks/useDeliveries'

export default function DeliveriesContent(){

    const {deliveries } = useDeliveries();

    console.log(deliveries.data)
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
                <div className={cls.deliveriesInfoItems}></div>
            </div>
        </div>
    )
}