import type { RfqsItem } from '@/components/modules/types/rfqs.types'
import cls from './RfqsListItem.module.css'
import Button from '@/components/shared/ui/Button'
import StatusBadge from '@/components/shared/ui/StatusBadge'
import { CheckIcon, ShowMoreIcon } from '@/components/shared/ui/icons'

type Props = {
    rfq: RfqsItem
}

export default function RfqApprovalActions({rfq}:Props){
    return(
        <div className={cls.approval}>
            <div className={cls.approvalContent}>
                <div>
                    <StatusBadge status={rfq.status} />
                    <ul className={cls.approvalSteps}>
                        {rfq?.approval?.steps?.map((item, index)=>(
                            <li key={index} className={item.status == 'rejected'? cls.rejected : ""}>
                                <div className={cls.approvalStepIcon}>
                                    <CheckIcon />
                                </div>
                                <div className={cls.approvalStepName}>
                                    <span>{item.member.short_name}</span>
                                    <span>{item.member.role_label}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <button className={cls.actionBtn}>
                        <ShowMoreIcon />
                    </button>
                </div>
            </div>
            <Button>
                Согласование
            </Button>
        </div>
    )
}