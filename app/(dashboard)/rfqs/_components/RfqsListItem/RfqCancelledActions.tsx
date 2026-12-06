import type { RfqsItem } from "@/components/modules/types/rfqs.types"
import cls from './RfqsListItem.module.css'
import StatusBadge from "@/components/shared/ui/StatusBadge"
import { ShowMoreIcon } from "@/components/shared/ui/icons"

type Props ={
    rfq: RfqsItem
}
export default function RfqCancelledACtions({rfq}:Props){
    return(
        <div className={cls.canceled}>
            <div className={cls.canceledTop}>
                <StatusBadge status={rfq.status}/>
                <button className={cls.actionBtn}>
                    <ShowMoreIcon />
                </button>
            </div>
        </div>
    )
}