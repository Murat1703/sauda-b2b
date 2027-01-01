import type { RfqsItem } from "@/components/modules/types/rfqs.types"
import cls from './RfqsListItem.module.css'
import StatusBadge from "@/components/shared/ui/StatusBadge"
import { UsersIcon, ShowMoreIcon, ComparisonIcon } from "@/components/shared/ui/icons"
import Tooltip from "@/components/shared/ui/Tooltip"
import { useRef } from "react"


type Props ={
    rfq: RfqsItem
}

export default function RfqCollectingActions({rfq}:Props){

    const moreRefBtn = useRef<HTMLButtonElement>(null)
    const responsesRefBtn = useRef<HTMLButtonElement>(null)
    const comparisonRefBtn = useRef<HTMLButtonElement>(null)

    return(
        <div className={cls.collecting}>
            <div className={cls.collectingInfo}>
                <StatusBadge status={rfq.status}/>
                <ul className={cls.collectingInfoStats}>
                    {rfq.status.label == 'Отправлены предложения' && 
                    <li>
                                <span>Кол-во участников</span>
                                <span>{rfq.stats.participants_count}</span>
                    </li>
                    }
                    <li>
                                <span>Отклики</span>
                                <span>{rfq.stats.responses_count}</span>
                                {rfq.stats.new_responses_count && 
                                <span className={cls.newResponsesCount}>+{rfq.stats.new_responses_count}</span>
                                }
                    </li>
                    <li>
                                <span>Просмотры</span>
                                <span>{rfq.stats.views_count}</span>
                    </li>
                </ul>
            </div>
            <div className={cls.collectingButtons}>
                {rfq.status.label == 'Отправлены предложения' && 
                <button className={cls.actionBtn} ref={moreRefBtn}>
                    <ShowMoreIcon />
                    <Tooltip text="К заявке" anchor={moreRefBtn}/>
                </button>
                }
                <button className={cls.actionBtn} ref={responsesRefBtn}>
                    <UsersIcon />
                    <Tooltip text="Отклики" anchor={responsesRefBtn}/>
                </button>
                <button className={cls.actionBtn} ref={comparisonRefBtn}>
                    <ComparisonIcon />
                    <Tooltip text="Сравнение" anchor={comparisonRefBtn}/>
                </button>
            </div>
        </div>
    )
}