'use state'
import Title from '@/components/shared/ui/Title'
import cls from './ApprovalsRfqsList.module.css'
import { CheckIcon, ChevronDropDownIcon, ShowMoreIcon } from '@/components/shared/ui/icons'
import { ApprovalRfqs } from '@/components/modules/types/approvals.types'
import ApprovalRfqsItem from './ApprovalRfqsItem'
import { useState } from 'react'
import ApprovalRfqModal from './ApprovalRfqModal'
import StatusBadge from '@/components/shared/ui/StatusBadge'
import CheckFiledIcon from '@/components/shared/ui/icons/CheckFilledIcon'
import Button from '@/components/shared/ui/Button'


type Props = {
    rfqs: ApprovalRfqs[]
}



export default function ApprovalsRfqsList ({rfqs}:Props) {
    const [showModal, setShowModal ] = useState<ApprovalRfqs | null>(null);
    const handleShowModal = (rfq:ApprovalRfqs) =>{
        setShowModal(rfq)
    }
    const handleCloseModal = () =>{
        setShowModal(null)
    }
    return(
        <>
        <div className={cls.approvalsRfqsListContainer}>
            <div className={cls.titleBlock}>
                <Title as='h3' size='lg'>
                    Заявки
                </Title>
                <button>
                    <ChevronDropDownIcon />
                </button>
            </div>
            <ul className={cls.list}>
                {rfqs.map((item,index)=>(
                    <ApprovalRfqsItem key={index} onClick ={()=>handleShowModal(item)}>
                        <div className={cls.approvalRfqsInfo}>
                            <div className={cls.approvalRfqsInfoTitle}>
                                <div className={cls.titleInfo}>
                                    <div>
                                        <span>{item.number}</span>
                                        <span>{item.object.display_name}</span>
                                    </div>
                                    <span>
                                        {item.title}
                                    </span>
                                </div>
                                <div>
                                    {item.categories.map((cat,index)=>(
                                        <span key={index}>
                                            {cat.name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div className={cls.approvalResponseInfo}>
                                <div className={cls.deadLineInfo}>
                                    <span>Даты приема</span>
                                    <span>до {item.responses_until?item.responses_until : 'не указано' }</span>
                                </div>
                                <div className={cls.deadLineInfo}>
                                    <span>Ответственный</span>
                                    <span>{item.responsible.short_name}</span>
                                </div>
                            </div>
                        </div>
                        <div className={cls.approvalRfqsSteps}>
                            <div className={cls.steps}>
                                <div className={cls.stepsInfo}>
                                    <StatusBadge status={item.status}/>
                                    <ul className={cls.stepsList}>
                                        {item.approval.steps.map((item,index)=>(
                                        <li key={index}>
                                            <div className={`${cls.icon} ${item.status !== 'pending' ? cls.rejectedIcon: ''}`}>
                                                <CheckIcon />
                                            </div>
                                            <div className={cls.nameBlock}>
                                                <span>{item.member.short_name}</span>
                                                <span>
                                                    {item.member.role_label}
                                                </span>
                                            </div>
                                        </li>

                                        ))}
                                    </ul>
                                </div>
                                <button>
                                    <ShowMoreIcon />
                                </button>
                            </div>
                            <Button >
                                Согласование
                            </Button>
                        </div>
                    </ApprovalRfqsItem>
                ))}
                {rfqs.length == 0 && 
                <div>Заявки не найдены</div>
                }
            </ul>
        </div>

        {showModal!==null && <ApprovalRfqModal rfq={showModal} onClose={handleCloseModal}/>}
        </>
    )
}