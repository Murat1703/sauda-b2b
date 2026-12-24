import { DashBoardSupplierEvent } from '@/components/modules/types/dashboard.supplier.types'
import cls from './DashBoardSupplierEventItem.module.css'
import { formatRelativeDate } from '@/components/shared/lib/date/formatRelativeDate'

type Props = {
    event: DashBoardSupplierEvent
}

export default function DashBoardSupplierEventItem({event}:Props){
    return(
        <li className={cls.item}>
            <div>
                <span>{event.type}</span>
                <span>{event.message}</span>
                <span>{formatRelativeDate(event.created_at)}</span>
            </div>
        </li>
    )
}