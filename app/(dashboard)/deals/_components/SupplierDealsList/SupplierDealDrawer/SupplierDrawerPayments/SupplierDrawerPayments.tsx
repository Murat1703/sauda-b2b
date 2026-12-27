import { useSupplierDealItemPayments } from '@/components/modules/hooks/useDeals'
import cls from './SupplierDrawerPayments.module.css'
import StatusBadge from '@/components/shared/ui/StatusBadge'
import { ShowMoreIcon } from '@/components/shared/ui/icons'
import { formatUniversalDate } from '@/components/shared/lib/date/formatUniversalDate'
import { formatNumber } from '@/components/shared/lib/counts/formatNumber'

type Props={
    id:number, 
}
export default function SupplierDrawerPayments({id}:Props){

    const {payments } = useSupplierDealItemPayments(id)

    if (payments.isLoading) return <span>Загрузка...</span>
    if (payments.isError) return <span>{payments.error.message}</span>
    if (!payments.data) return
    console.log('PAYMENMTS + ',payments.data)
    return(
        <table className={cls.table}>
            <thead>
                <tr>
                    <th>ID оплаты</th>
                    <th>Выставлен</th>
                    <th>К оплате</th>
                    <th>Статус</th>
                    <th>Счет на оплату</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                {payments.data.payments.map((payment)=>(
                    <tr key={payment.id}>
                        <td>{payment.number}</td>
                        <td>{payment.invoice_issued_at ? formatUniversalDate(payment.invoice_issued_at): ''}</td>
                        <td>{formatNumber(payment.amount)} ₸</td>
                        <td><StatusBadge status={payment.status}/></td>
                        <td>
                            {payment.invoice_number && `№${payment.invoice_number}`}
                            {!payment.invoice_number && 
                            <button className={cls.invoiceBtn}>
                                Выставить счет
                            </button>}
                        </td>
                        <td>
                            <ShowMoreIcon />
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}