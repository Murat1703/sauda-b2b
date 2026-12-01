import cls from './NotificationItem.module.css'
import type { Notification } from '@/components/modules/types/notifcations.type'
import { formatShortDate } from '@/components/shared/lib/date/formatShortDate'
import { NotificationIcon } from '@/components/shared/ui/icons'
import NotificationIconWrapper from '@/components/shared/ui/Notifications/NotificationIcon/NotificationIconWrapper'

type props = {
    notification: Notification
}
export default function NotificationItem({notification}: props){
    return(
        <div className={cls.item}>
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
    )
}