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

    const {addContact, deleteContact, updateContact, isLoading, error}= useProfileContacts();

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

    const [showSave, setShowSave] = useState(false)

    const [updateData, setUpdateData] = useState<Contacts>({
        type: "",
        value: ""
    })

    const [updateId, setUpdateId] = useState(0);

    const handleUpdateContact = (id:number) =>{
        setUpdateId(id)
    }

    const handleDeleteContact = (id:number)=>{
        deleteContact(id)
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
                    user.member.contacts.map((item, index)=>(
                    <li key={index}>
                        {(updateId === item.id) && 
                        <div className={cls.contactTypes}>
                            <select name="updateContact" id="updateContact"
                                value={updateData.type}
                                onChange={e => setUpdateData(prev => ({
                                    ...prev,
                                    type: e.target.value
                                }))}
                            >
                                <option value="phone" >Телефон</option>
                                <option value="email">Email</option>
                            </select>
                        </div>
                        }
                        { updateId!==item.id && <span>{item.type == "phone" ? "Телефон" : "Email"}</span>}
                        <div>
                            {(item.id==updateId) && <input
                                value={updateData.value}
                                onChange={(e)=>setUpdateData(prev=>({...prev, value: e.target.value}))}
                            />}
                            {(showSave == true && item.id==updateId) && 
                            <button onClick={()=>{setShowSave(false);
                            setUpdateId(0)
                            updateContact(item.id, updateData)}}>
                                <CheckFiledIcon/>    
                            </button>
                            }
                            {(updateId!==item.id) &&<span>{item.value}</span>}
                            {(showSave !== true ) &&
                            <button onClick={()=>{handleUpdateContact(item.id);
                            setUpdateData({
                                type: item.type,
                                value: item.value
                            })
                            setShowSave(true)
                            }}>
                                <EditIcon />
                            </button>
                            }
                            <button onClick={()=>handleDeleteContact(item.id)}>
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