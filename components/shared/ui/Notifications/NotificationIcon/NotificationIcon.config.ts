import type { ComponentType } from 'react';
import { NotificationWhiteIcon } from '../../icons';

type NotificationIconConfig = {
    icon: ComponentType;
    color: string;
};

export const notificationIcons: Record<
    string,
    NotificationIconConfig
> = {
    'announcement': {
        icon: NotificationWhiteIcon,
        color: 'info',
    },
    'deal.cancelled': {
        icon: NotificationWhiteIcon,
        color: 'danger',
    },
    'deal.confirmed': {
        icon: NotificationWhiteIcon,
        color: 'success',
    },
    'deal.closed': {
        icon: NotificationWhiteIcon,
        color: 'success',
    },
    'approval.required': {
        icon: NotificationWhiteIcon,
        color: 'warning',
    },
    'response.new': {
        icon: NotificationWhiteIcon,
        color: 'info',
    },
    'payment.confirmed': {
        icon: NotificationWhiteIcon,
        color: 'success',
    },
    'payment.invoiced': {
        icon: NotificationWhiteIcon,
        color: 'purple',
    },
    'delivery.dispatched': {
        icon: NotificationWhiteIcon,
        color: 'info',
    },
    'delivery.confirmed': {
        icon: NotificationWhiteIcon,
        color: 'success',
    },
};