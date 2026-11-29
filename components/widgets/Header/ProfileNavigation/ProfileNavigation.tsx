'use client'

import { MessageIcon, NotificationIcon, SettingsIcon } from '@/components/shared/ui/icons'
import cls from './ProfileNavigation.module.css'
import { useAuthStore } from '@/stores/useAuthStore'
import { useCountersStore } from '@/stores/useCounterStore'
import NotificationCounter from '@/components/shared/ui/NotificationCounter'
import { countReset } from 'console'

export default function ProfileNavigation(){

    const user = useAuthStore(state => state.user);
    console.log('user',user)
    const counter = useCountersStore(state => state.counters);

    const initials = `${user?.member?.first_name?.[0] ?? ''}${user?.member?.last_name?.[0] ?? ''}`.toUpperCase()
    console.log('initials', initials)

    return(
        <nav className={cls.profileNav}>
            <button></button>
            <button>
                <MessageIcon />
                {(counter?.chats ?? 0) > 0 && <NotificationCounter count={counter?.chats ?? 0} className={cls.profileNavCounter}/>}
            </button>
            <button>
                <NotificationIcon />
                {(counter?.notifications ?? 0) > 0 && <NotificationCounter count={counter?.notifications?? 0} className={cls.profileNavCounter}/>}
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