import type{ RfqsItem } from '@/components/modules/types/rfqs.types'
import cls from './RfqsListItem.module.css'
import StatusBadge from '@/components/shared/ui/StatusBadge'
import { ShowMoreIcon, HandShakeIcon } from '@/components/shared/ui/icons'
import Link from 'next/link'

type Props = {
    rfq: RfqsItem
}
export default function RfqDealApprovalActions({rfq}:Props){
    return(
        <div className={cls.dealApproval}>
            <div className={cls.dealApprovalTop}>
                <StatusBadge status={rfq.status}/>
                <button className={cls.actionBtn}>
                    <ShowMoreIcon />
                </button>
            </div>
            <ul className={cls.selectedInfo}>
                {rfq.deals.map((item, index)=>(
                <li className={cls.selectedItem} key={index}>
                    <span>Выбран</span>
                    <span>{item.supplier.name}</span>
                </li>
                ))}
            </ul>
            <Link href={'/deals'} className={cls.closedInfoLink}>
                <HandShakeIcon />
                <span>Перейти к сделке</span>
            </Link>
        </div>
    )
}