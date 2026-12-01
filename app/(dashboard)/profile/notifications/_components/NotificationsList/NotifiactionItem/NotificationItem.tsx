import cls from './NotificationItem.module.css'
import type { Notification } from '@/components/modules/types/notifcations.type'
import { formatShortDate } from '@/components/shared/lib/date/formatShortDate'
import NotificationIconWrapper from '@/components/shared/ui/Notifications/NotificationIcon/NotificationIconWrapper'

type props = {
    notification: Notification,
    onOpen: (notification: Notification)=>void,
}
export default function NotificationItem({notification, onOpen}: props){

    return(
        <>
        <div className={cls.item} onClick={()=>onOpen(notification)}>
            <NotificationIconWrapper type={notification.type}/>
            <div className={cls.itemText}>
                <div>
                    <div className={cls.itemTitle}>
                        <span>{notification.title}</span>
                        <div className={cls.itemDate}>
                            <span></span>
                            <span>{formatShortDate(notification.created_at)}</span>
                        </div>
                    </div>
                    <span className={cls.itemBody}>
                        {notification.body}
                    </span>
                </div>
            </div>
        </div>
        </>
    )
}