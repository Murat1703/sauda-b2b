import { User } from '@/stores/useAuthStore'
import cls from './ProfileModal.module.css'
import Title from '../../Title'
import { CloseIcon, EditIcon } from '../../icons'
import StatusBadge from '../../StatusBadge'

type props = {
    user: User,
    onClose: ()=>void
}
export default function ProfileModal({user, onClose}:props){

    const initials = `${user?.member?.first_name?.[0] ?? ''}${user?.member?.last_name?.[0] ?? ''}`.toUpperCase()


    return(
        <div className={cls.profileModalWrapper}>
            <div className={cls.profileModalContent} onClick={(e)=>e.preventDefault()}>
                <div className={cls.profileModalHeader}>
                    <Title as='h3' size='lg'>
                        Мой профиль
                    </Title>
                    <button onClick={onClose}>
                        <CloseIcon />
                    </button>
                </div>
                <div className={cls.profileModalContentInner}>
                    <div className={cls.profileModalImg}>
                        <div className={cls.profileModalImgWrapper}>
                            {user?.member.avatar_url==null && <span>{initials}</span>}
                        </div>
                        <button className={cls.changeImgBtn}>
                            <span>Изменить</span>
                        </button>
                    </div>
                    <div className={cls.profileModalInfo}>
                        <div className={cls.mainInfo}>
                            <div className={cls.mainInfoTitle}>
                                <Title as='h4' size='md'>
                                    Основные данные
                                </Title>
                                <StatusBadge status={user?.member.status}/>
                            </div>
                            <ul className={cls.mainInfoList}>
                                <li>
                                    <span>ID</span>
                                    <div>
                                        <span>{user?.member.number}</span>
                                    </div>
                                </li>
                                <li>
                                    <span>Роль</span>
                                    <div>
                                        <span>{user?.member.role_label}</span>
                                    </div>
                                </li>
                                <li>
                                    <span>Фамилия</span>
                                    <div>
                                        <span>{user?.member.last_name}</span>
                                        <button>
                                            <EditIcon />
                                        </button>
                                    </div>
                                </li>
                                <li>
                                    <span>Имя</span>
                                    <div>
                                        <span>{user?.member.first_name}</span>
                                        <button>
                                            <EditIcon />
                                        </button>
                                    </div>
                                </li>
                                <li>
                                    <span>Отчество</span>
                                    <div>
                                        <span>{user?.member.middle_name}</span>
                                        <button>
                                            <EditIcon />
                                        </button>
                                    </div>
                                </li>
                                <li>
                                    <span>Объекты</span>
                                    <div>
                                        <span>{user?.member.all_objects==true ? "Все объекты": "Не все объекты"}</span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div></div>
                    </div>
                </div>
            </div>
        </div>
    )
}