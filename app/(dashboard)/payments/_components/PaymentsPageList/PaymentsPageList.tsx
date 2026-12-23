import cls from './PaymentsPageList.module.css'
import type { PaymentItem } from '@/components/modules/types/payments.types'
import { formatDateTime } from '@/components/shared/lib/date/formatDateTime'
import { formatNumber } from '@/components/shared/lib/counts/formatNumber'
import { formatUniversalDate } from '@/components/shared/lib/date/formatUniversalDate'
import StatusBadge from '@/components/shared/ui/StatusBadge'
import { ShowMoreIcon } from '@/components/shared/ui/icons'
import PaymentsInfoDetails from '../PaymentInfoDetails'
import { useDrawer } from '@/components/modules/hooks/useDrawer'


type Props = {
    payments: PaymentItem[]
}
export default function PaymentsPageList({payments}: Props){

    const drawer = useDrawer();

    return(
        <>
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
                    <tr key={item.id} onClick={()=>drawer.open(item.id)}>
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
                            <button onClick={()=>drawer.open(item.id)}>
                                <ShowMoreIcon />
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
        {drawer.id!==null && 
        <PaymentsInfoDetails 
            id={drawer.id} 
            onClose={()=>drawer.close()}
        />}
        </>
    )
}