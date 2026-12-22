import Title from '@/components/shared/ui/Title'
import cls from './ApprovalsDealsList.module.css'
import { CheckIcon, ChevronDropDownIcon, ShowMoreIcon } from '@/components/shared/ui/icons'
import ApprovalsDealsItem from './ApprovalsDealsItem'
import { ApprovalDeal } from '@/components/modules/types/approvals.types'
import Image from 'next/image'
import { formatNumber } from '@/components/shared/lib/counts/formatNumber'
import Button from '@/components/shared/ui/Button'
import StatusBadge from '@/components/shared/ui/StatusBadge'
import { useState } from 'react'
import ApprovalDealModal from './ApprovalDealModal'


type Props = {
    deals: ApprovalDeal[]
}

export default function ApprovalsDealsList ({deals}:Props){
    const [showModal, setShowModal] = useState(0);

    const handleShowModal = (id:number) =>{
        setShowModal(id)
    }

    const handleCloseModal = () =>{
        setShowModal(0)
    }

    return(
        <>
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
                        <div className={cls.approvalDealInfo}>
                            <div className={cls.approvalDealTitle}>
                                <span>{deal.number}</span>
                                <div className={cls.badges}>
                                    <span>{deal.object.display_name}</span>
                                    <span>{deal.responsible.short_name}</span>
                                </div>
                                <div className={cls.rqsInfo}>
                                    <span>{deal.rfq.number} : {deal.rfq.title}</span>
                                    <span>{deal.coverage.label}</span>
                                </div>
                                <div className={cls.supplier}>
                                    <div className={cls.logo}>
                                        {deal.supplier.logo_url !==null && 
                                            <Image 
                                                src={deal.supplier.logo_url}
                                                width={16}
                                                height={16}
                                                alt={deal.supplier.name}
                                            />
                                        }
                                    </div>
                                    <span>{deal.supplier.name}</span>
                                </div>
                            </div>
                            <div className={cls.approvalBudget}>
                                <div className={cls.budgetItem}>
                                    <span>Сумма</span>
                                    <span >{formatNumber(deal.items_amount)} ₸</span>
                                </div>
                                <div className={cls.budgetItem}>
                                    <span>Бюджет</span>
                                    <span className={cls.budgetItemCount}>{formatNumber(deal.budget)} ₸</span>
                                </div>
                            </div>
                        </div>
                        <div className={cls.approvalDealStatus}>
                            <div className={cls.approvalDealStatusSteps}>
                                <div>
                                    <StatusBadge status={deal.status}/>
                                    <ul className={cls.steps}>
                                        {deal.approval.steps.map((step,index)=>(
                                        <li key={index}>
                                            <div className={`${cls.icon} ${step.status == 'rejected' ? cls.rejectedIcon: ''}`}>
                                                <CheckIcon />
                                            </div>
                                            <div className={cls.nameInfo}>
                                                <span>{step.member.short_name}</span>
                                                <span>{step.member.role_label}</span>
                                            </div>
                                        </li>
                                        ))}

                                    </ul>
                                </div>
                                <button onClick={()=>handleShowModal(deal.id)}>
                                    <ShowMoreIcon />
                                </button>
                            </div>
                            <Button>
                                Согласование
                            </Button>
                        </div>
                    </ApprovalsDealsItem>
                ))}
                {deals.length == 0 && <div>Сделки не обнаружены</div>}
            </ul>

        </div>
        {showModal!==0 &&
        <ApprovalDealModal id={showModal} onClose={handleCloseModal}/>}
        </>
    )
}