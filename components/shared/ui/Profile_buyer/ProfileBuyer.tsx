import type{ User } from '@/stores/useAuthStore'
import cls from './ProfileBuyer.module.css'
import { ProfileIcon } from '../icons'
import LogoutIcon from '../icons/LogoutIcon'
import { useClickOutside } from '@/components/modules/hooks/useClickOutside'
import { useRef } from 'react'
import { useAuthStore } from '@/stores/useAuthStore'

type props = {
    user: User,
    onClose: () => void,
    openProfileModal: ()=>void
}

export default function ProfileBuyer({user, onClose, openProfileModal}:props){

    const ref = useRef<HTMLDivElement>(null);
    const logout = useAuthStore(state => state.logout)
    useClickOutside(ref, onClose);


    return(
        <div ref={ref} className={cls.profileBuyer}>
            <div className={cls.userInfo}>
                <div className={cls.userInfoContent}>
                    <span>{user?.member.first_name} {user?.member.last_name}</span>
                    <span>{user?.member.role_label}</span>
                </div>
            </div>
            <div className={cls.profileBuyerActions}>
                <button onClick={()=>{openProfileModal(); onClose()}}>
                    <ProfileIcon />
                    <span>Мой профиль</span>
                </button>
                <button onClick={logout}>
                    <LogoutIcon />
                    <span>Выйти</span>
                </button>
            </div>
        </div>
    )
}