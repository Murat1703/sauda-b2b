import Title from '@/components/shared/ui/Title'
import cls from './ApprovalsDealsList.module.css'
import { ChevronDropDownIcon } from '@/components/shared/ui/icons'
import ApprovalsDealsItem from './ApprovalsDealsItem'
import { ApprovalDeal } from '@/components/modules/types/approvals.types'

type Props = {
    deals: ApprovalDeal[]
}

export default function ApprovalsDealsList ({deals}:Props){
    
    console.log(deals)

    return(
        <div className={cls.approvalsDeals}>
            <div className={cls.title}>
                <Title as='h3' size='lg'>
                    Сделки
                </Title>
                <button>
                    <ChevronDropDownIcon />
                </button>
            </div>
            <ul className={cls.approvalsDealsListContainer}>
                {deals.map((deal,index)=>(
                    <ApprovalsDealsItem key={index}>
                        {deal.number}
                    </ApprovalsDealsItem>
                ))}
            </ul>

        </div>
    )
}