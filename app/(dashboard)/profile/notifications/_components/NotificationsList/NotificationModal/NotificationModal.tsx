import type { Notification } from "@/components/modules/types/notifcations.type"
import cls from './NotificationModal.module.css'

type Props = {
    notification: Notification,
    onClose : () => void
}

export default function NotificationModal ({notification, onClose}: Props) {
    return(
        <div className={cls.notificationModalWrapper}>
            <div className={cls.notificationModalInner}>
                
            </div>
        </div>
    )
}