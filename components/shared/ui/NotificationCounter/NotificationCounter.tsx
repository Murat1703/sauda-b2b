import cls from './NotificationCounter.module.css'

type props = {
    count: number, 
    className?: string
}
export default function NotificationCounter ({count, className}: props){
    return(
        <span className={`${cls.notificationCounter} ${className ?? ``}`}>  
            {count}
        </span>
    )
}