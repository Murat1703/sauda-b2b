
import type{ RfqsItem } from "@/components/modules/types/rfqs.types"
import StatusBadge from "@/components/shared/ui/StatusBadge"
import cls from './RfqsListItem.module.css'
import { UsersIcon, ComparisonIcon } from "@/components/shared/ui/icons"

type Props = {
    rfq: RfqsItem
}
export default function RfqSummarizingActions({rfq}:Props){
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
                        <button className={cls.actionBtn}>
                            <UsersIcon />
                        </button>
                        <button className={cls.actionBtn}>
                            <ComparisonIcon />
                        </button>
                    </div>
                </div>

    )
}