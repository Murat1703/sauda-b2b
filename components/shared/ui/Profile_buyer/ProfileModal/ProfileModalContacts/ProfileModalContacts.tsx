import type { User } from "@/stores/useAuthStore"
import cls from './ProfileModalContacts.module.css'
import { PlusFilledIcon } from "../../../icons"
import { EditIcon } from "../../../icons"
import Title from "../../../Title"

type props = {
    user: User
}

export default function ProfileModalContacts ({user}: props){
    return(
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
            </ul>
            <button className={cls.contactsBtn}>
                <PlusFilledIcon />
                <span>Добавить контакт</span>
            </button>
        </div>

    )
}