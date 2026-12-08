'use state'
import Title from '@/components/shared/ui/Title'
import cls from './ApprovalsRfqsList.module.css'
import { ChevronDropDownIcon } from '@/components/shared/ui/icons'
import { ApprovalRfqs } from '@/components/modules/types/approvals.types'
import ApprovalRfqsItem from './ApprovalRfqsItem'
import { useState } from 'react'
import ApprovalRfqModal from './ApprovalRfqModal'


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

    console.log(showModal)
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
                        <span>{item.number}</span>
                    </ApprovalRfqsItem>
                ))}
            </ul>
        </div>

        {showModal!==null && <ApprovalRfqModal rfq={showModal} onClose={handleCloseModal}/>}
        </>
    )
}