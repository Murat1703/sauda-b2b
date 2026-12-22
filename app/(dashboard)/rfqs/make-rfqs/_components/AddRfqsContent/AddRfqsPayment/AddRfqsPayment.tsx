import Title from "@/components/shared/ui/Title";
import AddRfqsItem from "../AddRfqsItem";
import cls from './AddRfqsPayment.module.css'
import { useState } from "react";
import { ChevronDropDownIcon } from "@/components/shared/ui/icons";
import { useFormContext, useWatch } from "react-hook-form";
import type { RfqsDraft } from "@/components/modules/types/rfq-form.types";
import type { PaymentTerm } from "@/components/modules/types/rfqs.types";
import { useClickOutside } from "@/components/modules/hooks/useClickOutside";
import { useRef } from "react";

type Props = {
    paymentTermsList: PaymentTerm[]
}

export default function AddRfqsPayment({paymentTermsList}:Props){
    const {
        setValue,
        control,
        formState: { errors }
    } = useFormContext<RfqsDraft>();
    const listRef = useRef<HTMLUListElement>(null);


    const payment_mode = useWatch({
            control,
            name: 'payment_mode'}
    ) 
    const payment_term = useWatch({
            control,
            name: 'payment_term'}
    ) 
    const payment_term_id = useWatch({
            control,
            name: 'payment_term_id'}
    ) 
    const [showPaymentsList, setShowPaymentsList] = useState(false) 

    const handleSetPaymentMode = (item: string) =>{
        setValue('payment_mode', item, {
            shouldDirty: true,
            shouldValidate: true
        })
    }

    const handleSetPaymentTerm = (e:React.MouseEvent<HTMLLIElement>,item:PaymentTerm) =>{ 
        e.stopPropagation();
        setValue('payment_term', item, {
            shouldDirty: true,
            shouldValidate: true
        })
        setValue('payment_term_id', item.id, {
            shouldDirty: true,
            shouldValidate: true
        })
        handleClosePaymentTermsList()
    }
    console.log(payment_term)

    const handleShowPaymentTermsList = () =>{
        setShowPaymentsList(true)
    }
    const handleClosePaymentTermsList = () =>{
        setShowPaymentsList(false)
    }
    useClickOutside(listRef, handleClosePaymentTermsList);


    return(
        <AddRfqsItem>
            <Title as="h3" size="md">
                Оплата
            </Title>
            <div className={cls.paymentButtons}>
                <button 
                    type="button" 
                    className={payment_mode=='supplier_offers'? cls.active: '' } 
                    onClick={()=>handleSetPaymentMode('supplier_offers')}
                >
                    Условия предлагает поставщик
                </button>
                <button 
                    type="button" 
                    className={payment_mode=='fixed'? cls.active: ''} 
                    onClick={()=>handleSetPaymentMode('fixed')}
                >
                    Указать точные условия
                </button>
            </div>
            {payment_mode=='fixed' && 
            <div className={cls.termsContent}>
                <div className={cls.top}>
                    <span>Условия оплаты</span>
                </div>
                <button 
                    type="button" 
                    onClick={handleShowPaymentTermsList}
                >
                    <span>{payment_term ? payment_term.name: 'Выберите способ оплаты' }</span>
                    <div>
                        <ChevronDropDownIcon />
                    </div>
                </button>
                {showPaymentsList && 
                <ul className={cls.paymentTermsList} ref={listRef}>
                    {paymentTermsList.map((item)=>(
                        <li key={item.id} onClick={(e)=>handleSetPaymentTerm(e,item)}>
                            {item.name}
                        </li>   

                    ))}
                </ul>}
            </div>
            }
        </AddRfqsItem>
    )
}