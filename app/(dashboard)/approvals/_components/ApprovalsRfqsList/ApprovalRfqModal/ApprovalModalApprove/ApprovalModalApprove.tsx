import { CloseIcon } from '@/components/shared/ui/icons'
import cls from './ApprovalModalApprove.module.css'
import Title from '@/components/shared/ui/Title'
import { useApprovals } from "@/components/modules/hooks/useApprovals";
import SnackBar from '@/components/shared/ui/SnackBar/SnackBar';
import { useState } from 'react';
import { isAxiosError } from 'axios';

type Props = {
    id:number,
    onClose: ()=>void,
    rfq_number: string
}
export default function ApprovalModalApprove({id,onClose, rfq_number}:Props){
    const [snackBarText, setSnackBarText] = useState<string | null>(null);

    const {approve} = useApprovals();

    // if (!data)return null
    

    const handleApprove = () => {
        approve.mutate({id}, {
            onSuccess: () => {
                setSnackBarText('Заявка успешно согласована');
            },
            onError: (error) => {
                if (isAxiosError<{ message: string }>(error)) {
                    setSnackBarText(
                        error.response?.data?.message ?? error.message
                    );
                } else {
                    setSnackBarText(error.message);
                }

            }
        });
    };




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
            {snackBarText !== null && (
                <SnackBar
                    text={snackBarText}
                    onClose={() => setSnackBarText(null)}
                />
            )}

        </div>
    )
}