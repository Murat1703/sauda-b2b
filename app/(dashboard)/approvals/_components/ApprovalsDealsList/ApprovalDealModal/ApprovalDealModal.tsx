import Title from '@/components/shared/ui/Title'
import cls from './ApprovalDealModal.module.css'
import { CancelIcon, CheckIcon, CloseIcon } from '@/components/shared/ui/icons'
import { useDealItem } from '@/components/modules/hooks/useDeals'
import ApprovalDealInfo from './ApprovalDealInfo'
import ApprovalDealTable from './ApproveDealTable'
import ApprovalDealDelivery from './ApprovalDealDelviery'
import ApprovalDealComments from './ApprovalDealComments'
import ApprovalDealAttachments from './ApprovalDealAttachments'

type Props = {
    id: number | null,
    onClose: ()=>void
}

export default function ApprovalDealModal({id, onClose}: Props){
    
    const {dealItem} = useDealItem(id);
    if (dealItem.isLoading) return <span>Загрузка...</span>
    if (!dealItem.data) return

    console.log(dealItem.data)

    return(
        <div className={cls.modalWrapper} onClick={onClose}>
            <div 
                className={cls.modal} 
                onClick={(e)=>e.stopPropagation()}
            >
                <div className={cls.header}>
                    <Title as='h3' size='lg'>
                        Сделка {dealItem.data.deal.number}
                    </Title>
                    <button onClick={onClose}>
                        <CloseIcon />
                    </button>
                </div>
                <div className={cls.content}>
                    <ApprovalDealInfo deal={dealItem.data.deal}/>
                    <ApprovalDealTable deal={dealItem.data.deal}/>
                    <ApprovalDealDelivery deal={dealItem.data.deal}/>
                    <ApprovalDealComments deal={dealItem.data.deal}/>
                    <ApprovalDealAttachments deal={dealItem.data.deal}/>
                </div>
                <div className={cls.modalFooter}>
                    <button>
                        <CancelIcon />
                        <span>Отклонить</span>
                    </button>
                    <button>
                        <CheckIcon />
                        <span>Потвердить</span>
                    </button>
                </div>
            </div>
        </div>
    )
}