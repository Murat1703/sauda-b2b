import cls from './NotificationIcon.module.css'
import { notificationIcons } from './NotificationIcon.config';
import { NotificationIcon } from '../../icons';

type Props = {
    type: string
}

export default function NotificationIconWrapper({type}:Props){

    const config = Object.hasOwn(notificationIcons, type)
        ? notificationIcons[type]
        : {
            icon: NotificationIcon,
            color: 'neutral',
        };

    const Icon = config.icon;

    return(
        <div className={`${cls.icon} ${cls[config.color]}`}>
            <Icon />
        </div>
    )
}