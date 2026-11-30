import type { User } from "@/stores/useAuthStore"
import cls from './ProfileModalContacts.module.css'
import { DeleteIcon, PlusFilledIcon } from "../../../icons"
import { EditIcon } from "../../../icons"
import Title from "../../../Title"
import { useProfileContacts } from "@/components/modules/hooks/useProfileContacts"
import { useState } from "react"
import type { Contacts, ContactsResponse } from "@/components/modules/auth/auth.types"
import CheckFiledIcon from "../../../icons/CheckFilledIcon"

type props = {
    user: User
}

export default function ProfileModalContacts ({user}: props){

    const {addContact, deleteContact, isLoading, error}= useProfileContacts();

    const [isAdd, setIsAdd] = useState(false)

    const [contact, setContact] = useState<Contacts>({
        type: "phone",
        value: "",
    })

    console.log(contact)

    const handleAddContact = () =>{
        setIsAdd(true)
    }

    const handleSave = () =>{
        addContact(contact)
        setIsAdd(false)
        setContact({
            type:"",
            value: ""
        })
    }

    return(
        <>
        <div className={cls.mainInfo}>
            <div className={cls.mainInfoTitle}>
                <Title as='h4' size='md'>
                    Контактная информация
                </Title>
            </div>
            <ul className={cls.mainInfoList}>
                <li>
                    <span>Телефон</span>
                    <div>
                        <span>{user?.member.phone}</span>
                        <button>
                            <EditIcon />
                        </button>
                    </div>
                </li>
                <li>
                    <span>Email</span>
                    <div>
                        <span>{user?.member.email == null ? "Не указан": user?.member.email}</span>
                        <button>
                            <EditIcon />
                        </button>
                    </div>
                </li>
                {user.member.contacts.length >0 && 
                    user.member.contacts.map((contact, index)=>(
                    <li key={index}>
                        <span>{contact.type == "phone" ? "Телефон" : "Email"}</span>
                        <div>
                            <span>{contact.value}</span>
                            <button>
                                <EditIcon />
                            </button>
                            <button onClick={deleteContact(contact.id)}>
                                <DeleteIcon />
                            </button>
                        </div>
                    </li>
                    ))
                }
                {isAdd 
                && 
                <li>
                    <div className={cls.contactTypes}>
                        <select name="contact_type" id="contact_type"
                            value={contact.type}
                            onChange={e => setContact(prev => ({
                                ...prev,
                                type: e.target.value
                            }))}
                        >
                            <option value="phone" >Телефон</option>
                            <option value="email">Email</option>
                        </select>
                    </div>
                    <div>
                        <input 
                            placeholder="Введите данные" 
                            value={contact.value} 
                            onChange={e => setContact(prev => ({
                                ...prev,
                                value: e.target.value
                            }))}
                            required
                        />
                    </div>
                </li>}
            </ul>
            <button className={cls.contactsBtn} onClick={isAdd? handleSave : handleAddContact}>
                {isAdd ? <CheckFiledIcon /> : <PlusFilledIcon />}                
                <span>Добавить контакт</span>
                {error && <p>{error}</p>}
            </button>
        </div>
        </>
    )
}