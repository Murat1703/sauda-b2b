// 'use client';

// import { useQuery } from '@tanstack/react-query';

// import { notificationsApi } from '@/api/notifications.api';

// export function useNotifications(unread: 0 | 1 = 0, per_page=20, page=1) {
//         return useQuery({
//             queryKey: ['notifications', unread, per_page, page],
//             queryFn: ({signal}) => notificationsApi.getNotificationsList({
//                 unread, 
//                 per_page,
//                 page,
//                 signal
//             }),
//             staleTime: 30_000,
//         });
// };



'use client';

import {
    useQuery,
    useMutation,
    useQueryClient
} from '@tanstack/react-query';
import { useCountersStore } from '@/stores/useCounterStore';
import { countersApi } from '@/api/counters.api';

import { notificationsApi } from '@/api/notifications.api';

export function useNotifications(
    unread: 0 | 1 = 0,
    per_page = 20,
    page = 1
) {
    const queryClient = useQueryClient();

    const notifications = useQuery({
        queryKey: ['notifications', unread, per_page, page],

        queryFn: ({ signal }) =>
            notificationsApi.getNotificationsList({
                unread,
                per_page,
                page,
                signal
            }),

        staleTime: 30_000,
    });

    const readNotification = useMutation({
        mutationFn: (id: number) =>
            notificationsApi.getNotification(id),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['notifications']
            });
            countersApi.getCounters()
                .then(counters => {
                    useCountersStore
                        .getState()
                        .setCounters(counters);
                })
                .catch(console.error)


        }
    });

    return {
        ...notifications,
        readNotification: readNotification.mutate,
        readNotificationAsync: readNotification.mutateAsync,
        isReading: readNotification.isPending
    };
}