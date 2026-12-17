import Title from "@/components/shared/ui/Title";
import AddRfqsItem from "../AddRfqsItem";
import cls from './AddRfqsContacts.module.css'
import { ChevronDropDownIcon } from "@/components/shared/ui/icons";
import { useAuthStore } from "@/stores/useAuthStore";
import { useState } from "react";

export default function AddRfqsContacts(){

    const {user} = useAuthStore();
    const [phone, setPhone ]= useState<string>(user?.member.phone?? '')
    const [email, setEmail ]= useState<string>(user?.member.email?? '')


    console.log(user?.member.full_name)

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
                        <input value={email} onChange={(e)=>setEmail(e.target.value)}/>
                    </div>
                </div>
            </div>
        </AddRfqsItem>
    )
}