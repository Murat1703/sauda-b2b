import { CloseIcon } from '@/components/shared/ui/icons'
import cls from './PaymentModalAccept.module.css'
import Title from '@/components/shared/ui/Title'
import { PaymentResponse } from '@/components/modules/types/payments.types'
import { useConfirmPayment } from '@/components/modules/hooks/usePayments'
import SnackBar from '@/components/shared/ui/SnackBar/SnackBar'
import { useState } from 'react'


type Props = {
    payment: PaymentResponse,
    onClose: ()=>void
}
export default function PaymentModalAccept({payment, onClose}:Props){
    console.log('payment modal = ', payment)
    const {confirmPayment} = useConfirmPayment();

    const [showSnackBar, setShowSnackBar] = useState(false)

    const handleShowSnackBar = () =>(
        setShowSnackBar(true)
    )
    const handleCloseSnackBar = () =>(
        setShowSnackBar(false)
    )

    const handleConfirm = () => {
        confirmPayment.mutate(payment.id, {
            onSuccess: handleShowSnackBar
        });
    };

    return(
        <>
        <div className={cls.paymentModalWrapper} onClick={onClose}>
            <div className={cls.paymentModalInner} onClick={(e)=>e.stopPropagation()}>
                <div className={cls.paymentModalHeader}>
                    <button onClick={onClose}>
                        <CloseIcon />
                    </button>
                </div>
                <div className={cls.content}>
                    <div>
                        <Title as='h3' size='md'>
                            Подтвердите действие
                        </Title>
                        <span>
                            Вы уверены, что хотите подтвердить<br/>счет из оплаты {payment.number}? Счет будет выслан бухгалтеру на почтовый ящик.
                            <br/>
                            <br/>После проведения оплаты, вам необходимо подтвердить оплату вручную.
                        </span>
                    </div>
                </div>
                <div className={cls.footer}>
                    <button onClick={handleConfirm}>
                        <span>Потвердить</span>
                    </button>
                    <button onClick={onClose}>
                        <span>Вернуться назад</span>
                    </button>
                </div>
            </div>
        </div>
        {showSnackBar && <SnackBar text='Счет подтвержден и отправлен на оплату.' onClose={handleCloseSnackBar}/>}
        </>
    )
}
