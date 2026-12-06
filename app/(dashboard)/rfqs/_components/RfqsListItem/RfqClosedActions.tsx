import cls from './RfqsListItem.module.css'
import Link from 'next/link'
import StatusBadge from '@/components/shared/ui/StatusBadge'
import { ShowMoreIcon, HandShakeIcon } from '@/components/shared/ui/icons'
import type { RfqsItem } from '@/components/modules/types/rfqs.types'


type Props = {
    rfq: RfqsItem
}
export default function RfqClosedActions({rfq}: Props){
    return(
        <div className={cls.closedInfo}>
            <div className={cls.closedTop}>
                <StatusBadge status={rfq.status}/>
                <button className={cls.actionBtn}>
                    <ShowMoreIcon />
                </button>
            </div>
            <div className={cls.closedInfoItems}>
                {rfq.deals?.map((item, index)=>(
                    <div key={index}>
                        <span>Выбран</span>
                        <span>{item.supplier.name}</span>
                    </div>
                ))}
            </div>
            <Link href={'/deals'} className={cls.closedInfoLink}>
                <HandShakeIcon />
                <span>Перейти к сделкам</span>
            </Link>
        </div>

    )
}