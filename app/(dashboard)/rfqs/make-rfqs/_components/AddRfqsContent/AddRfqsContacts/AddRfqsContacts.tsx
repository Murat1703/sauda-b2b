import Title from "@/components/shared/ui/Title";
import AddRfqsItem from "../AddRfqsItem";
import cls from './AddRfqsContacts.module.css'
import { ChevronDropDownIcon } from "@/components/shared/ui/icons";
import { User } from "@/stores/useAuthStore";
import { useState } from "react";
import { useFormContext } from "react-hook-form";
import type { RfqsDraft } from "@/components/modules/types/rfq-form.types";

type Props = {
    user: User | null
}
export default function AddRfqsContacts({user}:Props){

    const { setValue } = useFormContext<RfqsDraft>();
    const [phone, setPhone ]= useState<string>(user?.member.phone?? '')
    const [email, setEmail ]= useState<string>(user?.member.email?? '')

    const handleChangeEmail = (item:string) =>{
        setEmail(item);
        setValue(
            'contact_email', item,{
                shouldDirty: true,
                shouldValidate: true
            }
        )
    }


    console.log(user)

    return(
        <AddRfqsItem>
            <Title as="h4" size="md">
                Дополнительная информация
            </Title>
            <div className={cls.contactsWrapper}>
                <div>
                    <div className={cls.inputWrapper}>
                        <div className={cls.top}>
                            <div className={cls.label}>
                                <span>Ответственный</span>
                                <span>*</span>
                            </div>
                        </div>
                        <div>
                            <span>{user?.member.full_name} (Вы)</span>
                            <button>
                                <ChevronDropDownIcon />
                            </button>
                        </div>
                    </div>
                    <div className={cls.inputWrapper}>
                        <div className={cls.top}>
                            <div className={cls.label}>
                                <span>Телефон</span>
                                <span>*</span>
                            </div>
                        </div>
                        <input value={phone} onChange={(e)=>setPhone(e.target.value)}/>
                    </div>
                    <div className={cls.inputWrapper}>
                        <div className={cls.top}>
                            <div className={cls.label}>
                                <span>Email</span>
                                <span>*</span>
                            </div>
                        </div>
                        <input value={email} onChange={(e)=>handleChangeEmail(e.target.value)}/>
                    </div>
                </div>
            </div>
            <div className={`${cls.inputWrapper} ${cls.comment}`}>
                <div className={cls.top}>
                    <div className={cls.label}>
                        <span>Комментарий</span>
                    </div>
                    <span>0/250</span>
                </div>
                <input placeholder="Комментарий"/>
            </div>
        </AddRfqsItem>
    )
}