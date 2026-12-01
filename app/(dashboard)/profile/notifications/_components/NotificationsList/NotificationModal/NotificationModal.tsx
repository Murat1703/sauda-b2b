import type { Notification } from "@/components/modules/types/notifcations.type"
import cls from './NotificationModal.module.css'
import Title from "@/components/shared/ui/Title"
import { CloseIcon } from "@/components/shared/ui/icons"
import { formatDateTime } from "@/components/shared/lib/date/formatDateTime"

type Props = {
    notification: Notification,
    onClose : () => void
}

export default function NotificationModal ({notification, onClose}: Props) {

    return(
        <div className={cls.notificationModalWrapper} onClick={onClose}>
            <div className={cls.notificationModalInner} onClick={(e)=>e.stopPropagation()}>
                <div className={cls.modalHeader}>
                    <Title as="h3" size="lg">
                        {notification.title}
                    </Title>
                    <button onClick={onClose}>
                        <CloseIcon />
                    </button>
                </div>
                <div className={cls.modalBody}>
                    <span>Опубликовано: {formatDateTime(notification.created_at)}</span>
                    <p>{notification.body ? notification.body : "Не заполнена информация"}</p>
                </div>
            </div>
        </div>
    )
}