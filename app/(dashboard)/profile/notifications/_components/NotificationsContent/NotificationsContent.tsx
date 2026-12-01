import cls from './NotificationsContent.module.css'

type props = {
    children: React.ReactNode
}

export default function NotificationsContent ({children}:props){
    return(
        <div className={cls.content}>
            {children}
        </div>
    )
}