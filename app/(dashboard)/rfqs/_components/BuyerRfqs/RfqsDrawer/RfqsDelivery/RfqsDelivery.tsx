import type{ RfqsItem } from "@/components/modules/types/rfqs.types"
import cls from './RfqsDelivery.module.css'
import Title from "@/components/shared/ui/Title"
import RfqsDrawerItem from "../RfqsDrawerItem"
import { ChevronDropDownIcon, ClockIcon, DeliveryIcon, PaymentIcon } from "@/components/shared/ui/icons"
import { formatUniversalDate } from "@/components/shared/lib/date/formatUniversalDate"
import { useState } from "react"

type Props = {
    rfq: RfqsItem
}
export default function RfqsDelivery({rfq}:Props){

    const [showDetails, setShowDetails] = useState(false)

    return(
        <RfqsDrawerItem>
            <div className={cls.titleBlock} onClick={()=>setShowDetails(!showDetails)}>
                <Title as="h3" size='md'>
                    Условия доставки и оплаты
                </Title>
                <button style={{rotate: showDetails? '180deg': '0deg'}}>
                    <ChevronDropDownIcon />
                </button>
            </div>
            {showDetails && 
            <div className={cls.deliveryContent}>
                <div className={cls.deliveryTime}>
                    <ClockIcon />
                    <div className={cls.deliveryTimeDetails}>
                        <span>Cрок поставки:</span>
                        <div>
                            <span>Дата доставки</span>
                            <span>до {formatUniversalDate(rfq.delivery_until)}</span>
                        </div>
                    </div>
                </div>
                <div className={cls.deliveryInformation}>
                    <div className={cls.deliveryInformationItem}>
                        <DeliveryIcon />
                        <div className={cls.deliveryInformationItemDetails}>
                            <span>Условия доставки: </span>
                            <span>Доставка от поставщика </span>
                        </div>
                    </div>
                    <div className={cls.deliveryInformationItem}>
                        <PaymentIcon />
                        <div className={cls.deliveryInformationItemDetails}>
                            <span>Условия оплаты: </span>
                            <span>{rfq?.payment_term?.name ? rfq?.payment_term?.name : "Не указано"} </span>
                        </div>
                    </div>
                </div>
            </div>}
        </RfqsDrawerItem>
    )
}