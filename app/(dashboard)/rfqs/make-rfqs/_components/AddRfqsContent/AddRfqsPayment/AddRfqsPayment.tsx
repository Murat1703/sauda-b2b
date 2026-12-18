import Title from "@/components/shared/ui/Title";
import AddRfqsItem from "../AddRfqsItem";
import cls from './AddRfqsPayment.module.css'
import { useState } from "react";
import { ChevronDropDownIcon } from "@/components/shared/ui/icons";

export default function AddRfqsPayment(){

    const [paymentTerm, setPaymentTerm] = useState('supplier') 

    return(
        <AddRfqsItem>
            <Title as="h3" size="md">
                Оплата
            </Title>
            <div className={cls.paymentButtons}>
                <button type="button" className={paymentTerm=='supplier'? cls.active: '' } onClick={()=>setPaymentTerm('supplier')}>
                    Условия предлагает поставщик
                </button>
                <button type="button" className={paymentTerm=='terms'? cls.active: ''} onClick={()=>setPaymentTerm('terms')}>
                    Указать точные условия
                </button>
            </div>
            <div className={cls.termsContent}>
                <div className={cls.top}>
                    <span>Условия оплаты</span>
                </div>
                <button>
                    <span>50% предоплата, 50% после поставки</span>
                    <div>
                        <ChevronDropDownIcon />
                    </div>
                </button>
            </div>
        </AddRfqsItem>
    )
}