
'use client'
import { ApprovalRfqs } from '@/components/modules/types/approvals.types'
import cls from './ApprovalRfqModal.module.css'
import Title from '@/components/shared/ui/Title'
import { CancelIcon, CheckIcon, CloseIcon } from '@/components/shared/ui/icons'
import ApprovalRfqModalInfo from './ApprovalRfqModalInfo'
import ApprovalRfqModalItems from './ApprovalRfqModalItems/ApprovalRfqModalItems'
import ApprovalRfqModalDelivery from './ApprovalRfqModalDelivery'
import { useRfqsItem } from '@/components/modules/hooks/useRfqs'
import ApprovalModalAttachments from './ApprovalModalAttachments'
import CancelButton from '@/components/shared/ui/icons/CancelIcon'
import Button from '@/components/shared/ui/Button'
import { useState } from 'react'
import ApprovalRfqModalReject from './ApprovalRfqModalReject'
import ApprovalModalApprove from './ApprovalModalApprove'


type ApprovalRfqModalProps = {
    rfq: ApprovalRfqs
    onClose: () => void
}
export default function ApprovalRfqModal({rfq,onClose}: ApprovalRfqModalProps){

    const {rfqsItem:{
        data: rfqItem,
        isLoading,
        isError,
        error
    }} = useRfqsItem(rfq.id);
    const[isReject, setIsReject] = useState(false)
    const[isApproval, setIsApproval] = useState(false)

    if (isLoading) return <span>Загрузка...</span>
    if (isError) return <span>{error.message}</span>
    if (!rfqItem?.rfq) return


    const handleRejectShowModal = () =>{
        setIsReject(true)
    }
    const handleRejectCloseModal = () =>{
        setIsReject(false)
    }

    const handleApprovalShowModal = () =>{
        setIsApproval(true)
    }
    const handleApprovalCloseModal = () =>{
        setIsApproval(false)
    }
    return(
        <>
        <div className={cls.modalWrapper} onClick={onClose}>
            <div className={cls.modalContent} onClick={(e)=>e.stopPropagation()}>
                <div className={cls.approvalRfqModalTitle}>
                    <Title as='h3' size='md'>
                        {rfq.title}
                    </Title>
                    <button onClick={onClose}>
                        <CloseIcon />
                    </button>
                </div>
                <div className={cls.body}>
                    <ApprovalRfqModalInfo rfq={rfqItem?.rfq}/>
                    <ApprovalRfqModalItems rfq={rfqItem?.rfq}/>
                    <ApprovalRfqModalDelivery rfq={rfqItem?.rfq}/>
                    <ApprovalModalAttachments rfq={rfqItem?.rfq}/>

                </div>
                <div className={cls.modalFooter}>
                    <Button onClick={handleRejectShowModal}>
                        <CancelIcon />
                        <span>Отклонить</span>
                    </Button>
                    <Button onClick={handleApprovalShowModal}>
                        <CheckIcon />
                        <span>Потвердить</span>
                    </Button>
                </div>
            </div>
        </div>
        {isReject && 
        <ApprovalRfqModalReject
            id = {rfq.approval.id}
            onClose={handleRejectCloseModal}
            number = {rfq.number}
        />}
        {isApproval &&( 
        <ApprovalModalApprove
            id={rfq.approval.id}
            onClose={handleApprovalCloseModal}
            rfq_number = {rfq.number}
        />

        )}
        </>
    )
}