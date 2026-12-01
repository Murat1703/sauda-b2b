'use client'

import cls from './NotificationsList.module.css'
import { useNotifications } from '@/components/modules/hooks/useNotifications';
import NotificationItem from './NotifiactionItem';
import Pagination from '@/components/shared/ui/Pagination';
import { useState } from 'react';
import NotificationModal from './NotificationModal';
import type { Notification } from '@/components/modules/types/notifcations.type';

export default function NotificationsList () {

    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(10);

    const {
        data: notifications,
        isLoading,
        isFetching,
        error,
        refetch,
        readNotification
    } = useNotifications(0 , perPage, page);

    console.log(
        'notifications PAge = ', notifications
    )

    const handlePerPageChange = (value: number) => {
        setPerPage(value);
        setPage(1);
    };

    const handleReadNotification = (id:number) =>{
        readNotification(id)
    }

    const [selectedNotification, seSelectedNotification] = useState<Notification | null>(null)

    const handleShowModal = (notification:Notification) =>{
        seSelectedNotification(notification);
        if (!notification.is_read) {
            readNotification(notification.id);
        }
    }

    const handleCloseModal = () => {
        seSelectedNotification(null)
    }


    return(
        <>
        <div className={cls.notificationsListWrapper}>
            <div className={cls.notificactionsList}>
                <div className={cls.notificactionsListContent}>
                    <span>Новые</span>
                    <ul>
                        {notifications?.data.filter((item=>item.is_read==false)).length ==0 && <span>Нет не прочитанных уведомлений</span>}
                        {notifications?.data.filter((item=>item.is_read==false)).map((item)=>
                        <li key={item.id}>
                            <NotificationItem notification={item} onOpen={handleShowModal}/>
                        </li>)}
                    </ul>
                </div>
                <div className={cls.notificactionsListContent}>
                    <span>Просмотренные</span>
                    <ul>
                        {notifications?.data.filter((item=>item.is_read==true)).length ==0 && <span>Нет  прочитанных уведомлений</span>}
                        {notifications?.data.filter((item=>item.is_read==true)).map((item)=>
                        <li key={item.id}>
                            <NotificationItem notification={item} onOpen={handleShowModal}/>
                        </li>)}
                    </ul>
                </div>
            </div>
            <div className={cls.notificationsFilters}>
                <button>
                    <span>Все уведомления</span>
                </button>
                <button>
                    <span>Рабочий процесс</span>
                </button>
                <button>
                    <span>Новости и предложения</span>
                </button>
                <button>
                    <span>Техническая поддержка</span>
                </button>
            </div>
        </div>
        <Pagination 
            currentPage={page}
            lastPage={notifications?.last_page ?? 1}
            perPage={perPage}
            onPageChange={setPage}
            onPerPageChange={handlePerPageChange}
        />
        {selectedNotification!==null && 
        <NotificationModal notification={selectedNotification} onClose={handleCloseModal}/>}
        </>
    )
}