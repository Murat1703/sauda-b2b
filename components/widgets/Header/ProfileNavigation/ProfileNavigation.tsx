'use client'

import { MessageIcon, NotificationIcon, SettingsIcon } from '@/components/shared/ui/icons'
import cls from './ProfileNavigation.module.css'
import { useAuthStore } from '@/stores/useAuthStore'
import { useCountersStore } from '@/stores/useCounterStore'
import NotificationCounter from '@/components/shared/ui/NotificationCounter'
import { useState } from 'react'
import ProfileBuyer from '@/components/shared/ui/Profile_buyer'
import ProfileModal from '@/components/shared/ui/Profile_buyer/ProfileModal'
import NotificationsShortList from '@/components/shared/ui/Notifications'
import Image from 'next/image'

export default function ProfileNavigation(){

    const user = useAuthStore(state => state.user);
    const counter = useCountersStore(state => state.counters);

    const initials = `${user?.member?.first_name?.[0] ?? ''}${user?.member?.last_name?.[0] ?? ''}`.toUpperCase()

    const [showProfileMenu, setShowProfileMenu] = useState(false)

    const handleShowProfileMenu = () =>{
        setShowProfileMenu(true)
    }

    const handleCloseProfileMenu = () =>{
        setShowProfileMenu(false)
    }

    const [showProfileModal, setShowProfileModal] = useState(false)
 
    const handleShowProfileModal = () =>{
        setShowProfileModal(true)
    }
    const handleCloseProfileModal = () =>{
        setShowProfileModal(false)
    }

    const [showNotificationsShort, setShowNotificationsShort] = useState(false);
    const handleShowNotifications = () =>{
        setShowNotificationsShort(true)
    }
    const handleCloseNotifications = () =>{
        setShowNotificationsShort(false)
    }


    return(
        <nav className={cls.profileNav}>
            <button></button>
            <button>
                <MessageIcon />
                {(counter?.chats ?? 0) > 0 && <NotificationCounter count={counter?.chats ?? 0} className={cls.profileNavCounter}/>}
            </button>
            <button onClick={handleShowNotifications}>
                <NotificationIcon />
                {(counter?.notifications ?? 0) > 0 && <NotificationCounter count={counter?.notifications?? 0} className={cls.profileNavCounter}/>}
            </button>
            <button>
                <SettingsIcon />
            </button>
            <button className={cls.avatarBtn} onClick={handleShowProfileMenu}>
                {user?.member.avatar_url == null && <span>{initials}</span>}
                {user?.member.avatar_url && <Image width={100} height={100} src={user.member.avatar_url} alt={user?.member.first_name} />}
            </button>
            {showProfileMenu && user && 
            <ProfileBuyer user={user } onClose={handleCloseProfileMenu} openProfileModal={handleShowProfileModal}/>}
            {showProfileModal && user 
                && <ProfileModal user={user} onClose={handleCloseProfileModal}/>
            }
            {showNotificationsShort && <NotificationsShortList onClose={handleCloseNotifications}/>}

        </nav>
    )
}