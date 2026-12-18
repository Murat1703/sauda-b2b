import Title from "@/components/shared/ui/Title";
import AddRfqsItem from "../AddRfqsItem";
import cls from './AddRfqsDelivery.module.css'
import { CalendarIcon } from "@/components/shared/ui/icons";
import { useRef, useState } from "react";
import { formatUniversalDate } from "@/components/shared/lib/date/formatUniversalDate";
import { useFormContext } from "react-hook-form";
import type { RfqsDraft } from "@/components/modules/types/rfq-form.types";


export default function AddRfqsDelivery(){

    const { setValue } = useFormContext<RfqsDraft>();


    const dateRef = useRef<HTMLInputElement>(null);

    const [date, setDate] = useState(Date())

    const [deliveryType, setDeliveryType] = useState('supplier')


    console.log(formatUniversalDate(date))

    const handleShowPicker = () =>{
        dateRef.current?.showPicker()
    }

    const handleChangeDate = (item:string)=>{
        setDate(item);                 
        setValue(
            'delivery_until',
            item,{
                shouldDirty: true,
                shouldValidate: true}
        )    
    }

    return(
        <AddRfqsItem>
            <Title as="h3" size="md">
                Доставка
            </Title>
            <div className={cls.deliveryTypes}>
                <button className={`${deliveryType == 'supplier'? cls.active: ''}`} type="button" onClick={()=>setDeliveryType('supplier')}>
                    От поставщика
                </button>
                <button type="button" className={`${deliveryType == 'any'? cls.active: ''}`} onClick={()=>setDeliveryType('any')}>
                    Не важно
                </button>
                <button type="button" className={`${deliveryType == 'pick_up'? cls.active: ''}`} onClick={()=>setDeliveryType('pick_up')}>
                    Самовывоз
                </button>
            </div>
            <div className={cls.delvieryDate}>
                <div className={cls.top}>
                    <span>Срок поставки, до</span>
                </div>
                <div className={cls.dateWrapper}>
                    <button type="button" className={cls.dateBtn} onClick={handleShowPicker}>
                        <span>{formatUniversalDate(date)}</span>
                        <CalendarIcon />
                    </button>
                    <input type="date" ref={dateRef} onChange={(e)=>{
                        handleChangeDate(e.target.value) 
                    } 
                    }/>
                </div>

            </div>
        </AddRfqsItem>
    )
}