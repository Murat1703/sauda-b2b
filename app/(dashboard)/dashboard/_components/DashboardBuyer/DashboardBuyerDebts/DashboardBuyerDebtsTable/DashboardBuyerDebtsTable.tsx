import cls from './DashboardBuyerDebtsTable.module.css'
import { ShowMoreIcon } from '@/components/shared/ui/icons'
import { formatNumber } from '@/components/shared/lib/counts/formatNumber'
import StatusBadge from '@/components/shared/ui/StatusBadge'
import type { BuyerDebtItem } from '@/components/modules/types/dashboard.buyer.types'
import Link from 'next/link'

type props = {
    items: BuyerDebtItem[]
}

export default function DashboardBuyerDebtsTable({items}:props){
    return(
        <div className={cls.tableWrapper}>
            <table className={cls.table}>
                <thead>
                    <tr>
                        <th>Поставщик</th>
                        <th>Ожид. платежа</th>
                        <th>К оплате</th>
                        <th>Статус</th>
                        <th></th>
                    </tr>
                </thead>

                <tbody>
                    {items?.map((item, index)=>(
                        <tr key={index}>
                            <td>{item.counterparty.name}</td>
                            <td>{item.due_date}</td>
                            <td>{formatNumber(item.remaining)} ₸</td>
                            <td>
                                <StatusBadge status={item.status}/>
                            </td>
                            <td>
                                <Link 
                                    href={`/payments/?id=${item.id}`}
                                    type="button"
                                    aria-label="Открыть поставку"
                                    className={cls.actionButton}
                                >
                                    <ShowMoreIcon />
                                </Link>
                            </td>
                        </tr>
                    ))}
                    {items?.length==0 && <tr><td>Нет данных</td></tr>}                    
                </tbody>
            </table>
        </div>
    )
}