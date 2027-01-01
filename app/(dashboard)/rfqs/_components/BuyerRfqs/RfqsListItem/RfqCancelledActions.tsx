import type { RfqsItem } from "@/components/modules/types/rfqs.types"
import cls from './RfqsListItem.module.css'
import StatusBadge from "@/components/shared/ui/StatusBadge"
import { ShowMoreIcon } from "@/components/shared/ui/icons"
import Tooltip from "@/components/shared/ui/Tooltip"
import { useRef } from "react"

type Props ={
    openDrawer: (id:number)=>void,
    rfq: RfqsItem
}
export default function RfqCancelledACtions({openDrawer, rfq}:Props){

    const moreRefBtn = useRef<HTMLButtonElement>(null)

    return(
        <div className={cls.canceled}>
            <div className={cls.canceledTop}>
                <StatusBadge status={rfq.status}/>
                <button className={cls.actionBtn} onClick={()=>openDrawer(rfq.id)} ref={moreRefBtn}>
                    <ShowMoreIcon />
                    <Tooltip text='К заявке' anchor={moreRefBtn}/>
                </button>
            </div>
        </div>
    )
}