import { NotificationsResponse } from "@/components/modules/types/notifcations.type";
import { api } from "@/components/shared/api/client";

type GetNotificationsParams = {
    unread?: 0 | 1;
    per_page?: number,
    page?: number,
    signal?: AbortSignal
};

export const notificationsApi = {
    async getNotificationsList({unread=0, per_page=20, page=1, signal }: GetNotificationsParams ={}):Promise<NotificationsResponse>  {
        const { data } = await api.get<NotificationsResponse>(
            '/procurement/notifications',
            { 
                params: {
                    unread, 
                    per_page,
                    page
                },
                signal,
             }
        );
        return data;
    },
    async getNotification(notificationId: number, signal?: AbortSignal){
        const response = await api.get(
            `/procurement/notifications/${notificationId}`,
            {signal}
        );
        return response.data;
    },
};