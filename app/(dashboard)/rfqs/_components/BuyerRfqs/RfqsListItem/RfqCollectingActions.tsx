import type { RfqsItem } from "@/components/modules/types/rfqs.types"
import cls from './RfqsListItem.module.css'
import StatusBadge from "@/components/shared/ui/StatusBadge"
import { UsersIcon, ShowMoreIcon, ComparisonIcon } from "@/components/shared/ui/icons"


type Props ={
    rfq: RfqsItem
}

export default function RfqCollectingActions({rfq}:Props){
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
                <button className={cls.actionBtn}>
                    <ShowMoreIcon />
                </button>
                }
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