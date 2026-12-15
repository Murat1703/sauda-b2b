import cls from './PaymentsPageList.module.css'
import type { PaymentItem } from '@/components/modules/types/payments.types'
import { formatDateTime } from '@/components/shared/lib/date/formatDateTime'
import { formatNumber } from '@/components/shared/lib/counts/formatNumber'
import { formatUniversalDate } from '@/components/shared/lib/date/formatUniversalDate'
import StatusBadge from '@/components/shared/ui/StatusBadge'
import { ShowMoreIcon } from '@/components/shared/ui/icons'


type Props = {
    payments: PaymentItem[]
}
export default function PaymentsPageList({payments}: Props){
    return(
        <table className={cls.table}>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Поставщик</th>
                    <th>Счет на оплату</th>
                    <th>Выставлено</th>
                    <th>Ожид. платежа</th>
                    <th>К оплате</th>
                    <th>Статус</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                {payments.map((item)=>(
                    <tr key={item.number}>
                        <td>
                            <div className={cls.info}>
                                <span>{item.number}</span>
                                <span>{formatDateTime(item.created_at)}</span>
                            </div>
                        </td>
                        <td>{item.counterparty.name}</td>
                        <td>{item.invoice_number ? `№${item.invoice_number}`: ''}</td>
                        <td>{item.invoice_issued_at ? formatUniversalDate(item.invoice_issued_at) : ''}</td>
                        <td>
                            {item.due_date ? formatUniversalDate(item.due_date) : ''}
                        </td>
                        <td>
                            {formatNumber(item.remaining)} ₸
                        </td>
                        <td>
                            <StatusBadge status={item.status}/>
                        </td>
                        <td>
                            <button>
                                <ShowMoreIcon />
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}