import { User } from '@/stores/useAuthStore'
import cls from './ProfileModal.module.css'
import Title from '../../Title'
import { CloseIcon } from '../../icons'
import ProfileModalName from './ProfileModalName'
import ProfileModalContacts from './ProfileModalContacts'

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
                        <ProfileModalName user={user}/>
                        <ProfileModalContacts user={user} />
                    </div>
                </div>
            </div>
        </div>
    )
}