import { CloseIcon } from '@/components/shared/ui/icons'
import cls from './ApprovalModalApprove.module.css'
import Title from '@/components/shared/ui/Title'
import { useApprovals } from "@/components/modules/hooks/useApprovals";
import SnackBar from '@/components/shared/ui/SnackBar/SnackBar';

type Props = {
    id:number,
    onClose: ()=>void,
    rfq_number: string
}
export default function ApprovalModalApprove({id,onClose, rfq_number}:Props){

    const {approve:{
        data,
        isError, 
        error
    }} = useApprovals();

    if (!data)return null
    

    const handleApprove = () =>{
        data.mutate(
            {
                id
            },
            // {
            //     onSuccess: () => {
            //         return <SnackBar text='Success' onClose={()=>(console.log(''))}/>
            //     }
            // }
        );
    }


    return(
        <div className={cls.approvalModalApproveWrapper} onClick={onClose}>
            <div className={cls.modal} onClick={(e)=>e.stopPropagation()}>
                <div className={cls.header}>
                    <button onClick={onClose}>
                        <CloseIcon />
                    </button>
                </div>
                <div className={cls.body}>
                    <div className={cls.modalInfo}>
                        <Title as='h3' size='md'>
                            Потвердите действие
                        </Title>
                        <span>Вы уверены, что хотите подтвердить<br/>заявку {rfq_number}?</span>
                    </div>
                </div>
                <div className={cls.actions}>
                    <button onClick={handleApprove }>
                        Потвердить
                    </button>
                    <button onClick={onClose}>
                        Вернуться назад
                    </button>
                </div>
            </div>
        </div>
    )
}