import Title from '@/components/shared/ui/Title'
import cls from './ApprovalRfqModalDelivery.module.css'
import { ChevronDropDownIcon, ClockIcon, DeliveryIcon, PaymentIcon } from '@/components/shared/ui/icons'
import { useRfqsItem } from '@/components/modules/hooks/useRfqs'
import { RfqsItem } from '@/components/modules/types/rfqs.types'

type Props = {
    rfq: RfqsItem
}

export default function ApprovalRfqModalDelivery({rfq}:Props){


    return(
        <div className={cls.delivery}>
            <div className={cls.title}>
                <Title as='h3' size='md'>
                    Условия доставки и оплаты
                </Title>
                <button>
                    <ChevronDropDownIcon />
                </button>
            </div>
            <div className={cls.deliveryInfo}>
                <div className={cls.deliveryInfoItem}>
                    <ClockIcon />
                    <div>
                        <span>Срок поставки:</span>
                        <div>
                            <span>№ товаров (1 – 8)</span>
                            <span>до 23.08.26</span>
                        </div>
                        <div>
                            <span>№ товаров (1 – 8)</span>
                            <span>до 23.08.26</span>
                        </div>
                    </div>
                </div>
                <div>
                    <div className={cls.deliveryInfoItem}>
                        <DeliveryIcon />
                        <div>
                            <span>Условия доставки:</span>
                            <div>
                                <span>Доставка от поставщика</span>
                            </div>
                        </div>
                    </div>
                    <div className={cls.deliveryInfoItem}>
                        <PaymentIcon />
                        <div>
                            <span>Условия оплаты:</span>
                            <div>
                                <span>На усмотрение поставщика</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}