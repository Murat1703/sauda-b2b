import NotificationIconWrapper from '../NotificationIcon/NotificationIconWrapper'
import cls from './NotificationsShortItrem.module.css'
import type { Notification } from '@/components/modules/types/notifcations.type'
import { formatShortDate } from '@/components/shared/lib/date/formatShortDate'

type props = {
    notification: Notification
}
export default function NotificationsShortItem({notification}: props){
    return(
        <div className={cls.notificationsShortItem}>
            <div className={cls.notificationsShortItemInner}>
                <div className={cls.notificationsItemType}>
                    <NotificationIconWrapper type={notification.type}/>
                </div>
                <div className={cls.notificationsItemTextWrapper}>
                    <div className={cls.notificationsItemText}>
                        <span>{notification.title}</span>
                        <span>{notification.body}</span>
                    </div>
                </div>
            </div>
            <div className={cls.notificationsTime}>
                <span></span>
                <span>{formatShortDate(notification.created_at)}</span>
            </div>
        </div>
    )
}