import cls from './DealItemPaymentsTab.module.css'
import { useDealPayments } from '@/components/modules/hooks/useDeals'
import type { DealItem } from '@/components/modules/types/deals.types'
import { formatShortDate } from '@/components/shared/lib/date/formatShortDate'
import { formatNumber } from '@/components/shared/lib/counts/formatNumber'
import StatusBadge from '@/components/shared/ui/StatusBadge'
import { ShowMoreIcon } from '@/components/shared/ui/icons'

type Props ={
    deal: DealItem
}
export default function DealItemPaymentsTab({deal}:Props){

    const {dealItemsPaymentsTab} = useDealPayments(deal.id)

    console.log(dealItemsPaymentsTab.data)

    return(
        <div className={cls.tableWrapper}>
            {dealItemsPaymentsTab.data?.payments.length == 0 && <span>Не найдено данных об оплатах</span>}
            {dealItemsPaymentsTab.data?.payments.length !== 0 && 
            <table className={cls.table}>
                <thead>
                    <tr>
                        <th>ID оплаты</th>
                        <th>Счет на оплату</th>
                        <th>Выставлен</th>
                        <th>сумма</th>
                        <th>Статус</th>
                        <th>Оплачено</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {dealItemsPaymentsTab.data?.payments.map((payment, index)=>(
                        <tr key={index}>
                            <td>{payment.number}</td>
                            <td>{payment.invoice_number ? `№${payment.invoice_number}`: `Не указан`}</td>
                            <td>{formatShortDate(payment.invoice_issued_at)}</td>
                            <td>{formatNumber(payment.amount)} ₸</td>
                            <td><StatusBadge status={payment.status}/></td>
                            <td>{payment.paid_at ? formatShortDate(payment.paid_at): '-'}</td>
                            <td><ShowMoreIcon /></td>
                        </tr>
                    ))}
                </tbody>
            </table>
            }
        </div>
    )
}

