import Link from 'next/link';
import Title from '../Title'
import cls from './NotificationsShortList.module.css'
import { useNotifications } from '@/components/modules/hooks/useNotifications'
import NotificationsShortItem from './NotificationsShortItem';
import { useClickOutside } from '@/components/modules/hooks/useClickOutside';
import { useRef } from 'react';

type props = {
    onClose: ()=>void
}

export default function NotificationsShortList({onClose}:props){

    const {
        data: notifications,
        isLoading,
        isFetching,
        error,
        refetch
    } = useNotifications();

    const ref = useRef<HTMLDivElement>(null);
    useClickOutside(ref, onClose);

    
    return(
        <div ref={ref} className={cls.notificationsShortList}>
            <div className={cls.shortListHeader}>
                <Title as='h4' size='md'>
                    Уведомления
                </Title>
            </div>
            <div className={cls.shortListContent}>
                {isLoading && <span>Загрузка...</span>}
                {error && <span>{error.message}</span>}
                <div className={cls.shortList}>
                    <span>Новые</span>
                    <ul>
                        {notifications?.data?.filter((item=>item.is_read ==false)).slice(0,3).map((item)=>(
                            <li key={item.id}>
                               <NotificationsShortItem notification={item}/>
                            </li>

                        ))}
                        </ul>
                </div>
                <div className={cls.shortList}>
                    <span>Прочитанные</span>
                    <ul>
                        {notifications?.data?.filter((item=>item.is_read ==true)).length==0 &&  <span>Нет прочитанных уведомлений</span>}
                        {notifications?.data?.filter((item=>item.is_read ==true)).slice(0,3).map((item)=>(
                            <li key={item.id}>
                               <NotificationsShortItem notification={item}/>
                                {item.title}
                            </li>
                        ))}
                        </ul>
                </div>
            </div>
            <Link href={'/profile/notifications'} className={cls.shortListFooter} onClick={onClose}>
                <span>Показать все</span>
            </Link>
        </div>
    )
} 