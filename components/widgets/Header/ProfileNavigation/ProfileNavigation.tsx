'use client'

import { MessageIcon, NotificationIcon, SettingsIcon } from '@/components/shared/ui/icons'
import cls from './ProfileNavigation.module.css'
import { useAuthStore } from '@/stores/useAuthStore'

export default function ProfileNavigation(){

    const user = useAuthStore(state => state.user);
    console.log('user',user)

    const initials = `${user?.member?.first_name?.[0] ?? ''}${user?.member?.last_name?.[0] ?? ''}`.toUpperCase()
    console.log('initials', initials)

    return(
        <nav className={cls.profileNav}>
            <button></button>
            <button>
                <MessageIcon />
            </button>
            <button>
                <NotificationIcon />
            </button>
            <button>
                <SettingsIcon />
            </button>
            <button className={cls.avatarBtn}>
                <span>{initials}</span>
            </button>
        </nav>
    )
}