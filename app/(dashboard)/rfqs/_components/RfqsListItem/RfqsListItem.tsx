import type{ RfqsItem } from '@/components/modules/types/rfqs.types'
import cls from './RfqsListItem.module.css'
import { formatDateTime } from '@/components/shared/lib/date/formatDateTime'
import RfqClosedActions from './RfqClosedActions'
import RfqApprovalActions from './RfqApprovalActions'
import RfqSummarizingActions from './RfqSummarizingActions'
import RfqDealApprovalActions from './RfqDealApprovalActions'
import RfqCancelledACtions from './RfqCancelledActions'
import RfqCollectingActions from './RfqCollectingActions'
import RfqRejectedActions from './RfqRejectedActions'

type rfqListItemProps = {
    rfq: RfqsItem
}
export default function RfqsListItem ({rfq}:rfqListItemProps){
    return(
        <li className={cls.listItem}>
            <div className={cls.left}>
                <div className={cls.rfqsInfo}>
                    <div className={cls.rfqsTitleBlock}>
                        <div>
                            <span>{rfq.number}</span>
                            <span>{rfq.object.name}</span>
                        </div>
                        <span>{rfq.title}</span>
                    </div>
                    <div className={cls.rfqsCategories}>
                        {rfq.categories.map((cat)=>(
                            <span key={cat.id} className={cls.category}>{cat.name}</span>
                        )
                        )}
                    </div>
                </div>
                <div className={cls.rfqsDeadLineInfo}>
                    <div className={cls.rfqsDeadLineInfoItem}>
                        <span>Даты приема:</span>
                        <span>{formatDateTime(rfq.responses_until)}</span>
                    </div>
                    <div className={cls.rfqsDeadLineInfoItem}>
                        <span>Ответственный:</span>
                        <span>{rfq.responsible.short_name}</span>
                    </div>
                </div>
            </div>
            <div className={cls.right}>
                {rfq.status.value == 'closed' && <RfqClosedActions rfq={rfq}/>
                }
                {rfq.status.value == 'on_approval' && <RfqApprovalActions rfq={rfq}/>                }
                {rfq.status.value == 'deal_approval' && <RfqDealApprovalActions rfq={rfq}/>                }
                {rfq.status.value == 'summarizing' && <RfqSummarizingActions rfq={rfq}/>
                }
                {rfq.status.value == 'cancelled' && <RfqCancelledACtions rfq={rfq} />}
                {rfq.status.value == 'collecting' && <RfqCollectingActions rfq={rfq}/>
                }
                {rfq.status.value == 'rejected' && <RfqRejectedActions rfq={rfq}/>}
            </div>
        </li>
    )
}