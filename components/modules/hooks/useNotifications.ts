'use client';

import { useQuery } from '@tanstack/react-query';

import { notificationsApi } from '@/api/notifications.api';

export function useNotifications(unread: 0 | 1 = 0, per_page=20, page=1) {
        return useQuery({
            queryKey: ['notifications', unread, per_page, page],
            queryFn: ({signal}) => notificationsApi.getNotificationsList({
                unread, 
                per_page,
                page,
                signal
            }),
            staleTime: 30_000,
        });
    };



