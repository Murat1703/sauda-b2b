import { DealListItem } from '@/components/modules/types/deals.types'
import cls from './SupplierDealListItem.module.css'
import Image from 'next/image'
import { CommentIcon, DeliveriesIcon, ExclamationMarkRed, ExlamationMark, PaymentIcon, ShowMoreIcon } from '@/components/shared/ui/icons'
import { formatNumber } from '@/components/shared/lib/counts/formatNumber'
import { formatShortDate } from '@/components/shared/lib/date/formatShortDate'
import StatusBadge from '@/components/shared/ui/StatusBadge'
import Button from '@/components/shared/ui/Button'

type Props = {
    deal: DealListItem,
    showDrawer: ()=>void;
}
export default function SupplierDealListItem({showDrawer, deal}:Props){
    return(
        <li className={cls.item} onClick={showDrawer}>
            <div className={cls.itemInfo}>
                <div className={cls.itemTitleBlock}>
                    <span className={cls.title}>{deal.number}</span>
                    <div className={cls.responsePerson}>
                        <span>
                            {deal.responsible.short_name}
                        </span>
                    </div>
                    <div className={cls.dealRfq}>
                        <span>{deal.rfq.number}:{deal.rfq.title}</span>
                        <span>{deal.coverage.label}</span>
                    </div>
                    <div className={cls.dealBuyer}>
                        <div className={cls.dealBuyerLogo}>
                            {deal.buyer.logo_url && <Image src={deal.buyer.logo_url} width={16} height={16} alt={deal.buyer.name}/>}
                            
                        </div>
                        <span>{deal.buyer.name}</span>
                        <CommentIcon />
                    </div>
                </div>
            </div>
            <ul className={cls.itemRegion}>
                <li>
                    <span>Регион</span>
                    <span>{deal.city}</span>
                </li>
                <li>
                    <span>Объект</span>
                    <span>{deal.object.display_name}</span>
                </li>
                <li>
                    <span>Сумма</span>
                    <span>{formatNumber(deal.items_amount)}  ₸</span>
                </li>
                <li>
                    <span>Срок поставки</span>
                    <span>до {formatShortDate(deal.delivery_until)}  </span>
                </li>
            </ul>
            <div className={cls.itemStatus}>
                <div className={cls.itemStatusWrapper}>
                    {deal.alerts.length!== 0  && 
                    <div className={cls.alerts}>
                        {deal.alerts.map((alert)=>(
                            <div key={alert.code} className={`${cls.alertItem} ${cls[`${alert.code}`]}`}>
                                {alert.code === 'delivery_failed' || alert.code === 'payment_overdue' ?  <ExclamationMarkRed />: <ExlamationMark/>}
                                <span>{alert.label}</span>
                            </div>
                        ))}
                    </div>
                    }
                    <StatusBadge status={deal.status}/>
                </div>
                <div></div>
                {deal.status.value==='supplier_confirmation' && 
                <Button>
                    <span>Потверждение</span>
                </Button>}
                {deal.status.value!=='supplier_confirmation' &&
                <ul className={cls.paymentsInfo}>
                    <li>
                        <span>Поставки</span>
                        <span>{deal.deliveries.done} / {deal.deliveries.total}</span>
                    </li>
                    <li>
                        <span>Оплаты</span>
                        <span>{deal.payments.done} / {deal.payments.total}</span>
                    </li>
                </ul>

                }
            </div>
            <div className={cls.itemActions}>
                <button>
                    <ShowMoreIcon/>
                </button>
                <button>
                    <DeliveriesIcon/>
                </button>
                <button>
                    <PaymentIcon/>
                </button>
            </div>
        </li>
    )
}