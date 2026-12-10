import { DealItem } from "@/components/modules/types/deals.types"
import cls from './ApprovalDealDelivery.module.css'
import Title from "@/components/shared/ui/Title"
import { ChevronDropDownIcon, ClockIcon, DeliveryIcon, PaymentIcon } from "@/components/shared/ui/icons"
import { formatShortDate } from "@/components/shared/lib/date/formatShortDate"

type Props ={
    deal: DealItem
}
export default function ApprovalDealDelivery({deal}:Props){
    return(
        <div className={cls.deliveryWrapper}>
            <div className={cls.titleBlock}>
                <Title as="h3" size="md">
                    Услловия доставки и оплаты
                </Title>
                <button>
                    <ChevronDropDownIcon/>
                </button>
            </div>
            <div className={cls.content}>
                <div className={cls.deliveryItem}>
                    <ClockIcon />
                    <div className={cls.deliveryItemInfo}>
                        <span>Срок поставки</span>
                        {deal.delivery_groups.map((item, index)=>(
                            <div key={index}>
                                <span>№ товаров ({item.positions})</span>
                                <span>{formatShortDate(item.delivery_date)}</span>
                            </div>
                        ))}

                    </div>
                </div>
                <div className={cls.deliveryItemsRight}>
                    <div className={cls.deliveryItem}>
                        <DeliveryIcon />
                        <div className={cls.deliveryItemInfo}>
                            <span>Условия доставки:</span>
                            <span>{deal.delivery_mode == 'delivery' ? 'Доставка от поставщика': ''}</span>
                        </div>
                    </div>
                    <div className={cls.deliveryItem}>
                        <PaymentIcon />
                        <div className={cls.deliveryItemInfo}>
                            <span>Условия оплаты:</span>
                            <span>{deal.payment_term?.name == null ? 'Полная': deal.payment_term.name}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}