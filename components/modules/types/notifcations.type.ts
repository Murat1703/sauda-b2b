export type NotificationSubject = {
    type: string;
    id: number;
};

export type Notification = {
    id: number;
    type: string;
    title: string;
    body: string | null;
    subject: NotificationSubject;
    is_read: boolean;
    created_at: string;
};

export type NotificationsResponse = {
    data: Notification[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    unread_count: number
};