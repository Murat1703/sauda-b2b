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
    if (!rfqItem?.rfq) return
    if (isLoading) return <span>Loading...</span>

    return(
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
                    <Button>
                        <CancelIcon />
                        <span>Отклонить</span>
                    </Button>
                    <Button>
                        <CheckIcon />
                        <span>Потвердить</span>
                    </Button>
                </div>
            </div>
        </div>
    )
}