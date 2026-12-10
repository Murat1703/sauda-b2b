import type{ DealItem } from '@/components/modules/types/deals.types'
import cls from './ApprovalDealComments.module.css'
import Title from '@/components/shared/ui/Title'
import { ChevronDropDownIcon } from '@/components/shared/ui/icons'

type Props ={
    deal: DealItem
}

export default function ApprovalDealComments({deal}:Props){
    return(
        <div className={cls.approvalDealComments}>
            <div className={cls.titleBlock}>
                <Title as='h3' size='md'>
                    Комментарий
                </Title>
                <button>
                    <ChevronDropDownIcon />
                </button>
            </div>
            <div className={cls.content}>
                <span>
                    {deal.supplier_comment}
                </span>
            </div>
        </div>
    )
}