import { User } from '@/stores/useAuthStore'
import cls from './ProfileModal.module.css'
import Title from '../../Title'
import { CloseIcon } from '../../icons'
import ProfileModalName from './ProfileModalName'
import ProfileModalContacts from './ProfileModalContacts'
import { useRef } from 'react'
import { useClickOutside } from '@/components/modules/hooks/useClickOutside'
import { useUpload } from '@/components/modules/hooks/useUpload'
import { useUpdateAvatar } from '@/components/modules/hooks/useUpdateProfileAvatar'
import Image from 'next/image'

type props = {
    user: User,
    onClose: ()=>void
}

export default function ProfileModal({user, onClose}:props){

    const {
        mutate: updateAvatar,
        isPending,
        isError,
        error
    } = useUpdateAvatar();

    const handleUpload = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = e.target.files?.[0];
        if (!file) return;
        updateAvatar(file);
        e.target.value = '';
    };

    const initials = `${user?.member?.first_name?.[0] ?? ''}${user?.member?.last_name?.[0] ?? ''}`.toUpperCase()

    const ref = useRef<HTMLDivElement>(null);
    useClickOutside(ref, onClose);

    return(
        <div ref={ref} className={cls.profileModalWrapper} onClick={onClose}>
            <div className={cls.profileModalContent} onClick={(e)=>e.stopPropagation()}>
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
                            {user?.member.avatar_url!==null && 
                            <Image src={user?.member.avatar_url} width={100} height={100} alt={user?.member.first_name}/>}
                        </div>
                        <button className={cls.changeImgBtn}>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleUpload}
                                disabled={isPending}
                            />
                            <span>Изменить</span>
                            {isError && <span>{error.message}</span>}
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