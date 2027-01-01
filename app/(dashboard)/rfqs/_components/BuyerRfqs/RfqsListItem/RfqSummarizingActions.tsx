
import type{ RfqsItem } from "@/components/modules/types/rfqs.types"
import StatusBadge from "@/components/shared/ui/StatusBadge"
import cls from './RfqsListItem.module.css'
import { UsersIcon, ComparisonIcon, ShowMoreIcon } from "@/components/shared/ui/icons"
import Tooltip from "@/components/shared/ui/Tooltip"
import { useRef } from "react"

type Props = {
    rfq: RfqsItem
}
export default function RfqSummarizingActions({rfq}:Props){
    const moreRefBtn = useRef<HTMLButtonElement>(null);
    const responsesRefBtn = useRef<HTMLButtonElement>(null);
    const comparisonRefBtn = useRef<HTMLButtonElement>(null);
    return(
                <div className={cls.rfqSummarizing}>
                    <div className={cls.summarizingContent}>
                        <StatusBadge status={rfq.status}/>
                        <ul className={cls.counters}>
                            <li>
                                <span>Отклики</span>
                                <span>{rfq.stats.responses_count}</span>
                                {rfq.stats.new_responses_count > 0 && 
                                <span className={cls.newResponsesCount}>+{rfq.stats.new_responses_count}</span>} 
                            </li>
                            <li>
                                <span>Просмотры</span>
                                <span>{rfq.stats.views_count}</span>
                            </li>
                        </ul>
                    </div>
                    <div className={cls.summarizingButtons}>
                        <button className={cls.actionBtn} ref={moreRefBtn}>
                            <ShowMoreIcon />
                            <Tooltip text="К заявке" anchor={moreRefBtn}/>
                        </button>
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