import {
    HomeIcon,
    HomeIconFilled,
    DealsIcon,
    ProvidersIcon,
    DocumentsIcon,
    AnalyticsIcon,
    SettingsIcon,
    LeadsIcon,
    LeadsFilledIcon,
    ApprovalsIcon,
    ApprovalsFilledIcon,
    DealsFilledIcon,
    DeliveriesIcon,
    DeliveriesFilledIcon,
    DocumentsFilledIcon,
    ObjectsIcon,
    ObjectsFilledIcon,
    UsersIcon,
    UsersFilledIcon,
    SettingsFilledIcon,
    SuppliersFilledIcon
} from '@/components/shared/ui/icons';

export const sidebarNavigation = [
    {
        title: 'Главная',
        href: '/dashboard',
        icon: HomeIcon,
        filledIcon: HomeIconFilled
    },
    {
        title: 'Поставщики',
        href: '/suppliers',
        icon: ProvidersIcon,
        filledIcon: SuppliersFilledIcon
    },
    {
        title: 'Аналитика',
        href: '/analytics',
        icon: AnalyticsIcon,
        filledIcon: AnalyticsIcon
    },
    {
        title: 'Заявки',
        href: '/rfqs',
        icon: LeadsIcon,
        filledIcon: LeadsFilledIcon
    },
    {
        title: 'Согласования',
        href: '/approvals',
        icon: ApprovalsIcon,
        filledIcon: ApprovalsFilledIcon
    },
    {
        title: 'Сделки',
        href: '/deals',
        icon: DealsIcon,
        filledIcon: DealsFilledIcon
    },
    {
        title: 'Поставки',
        href: '/delvieries',
        icon: DeliveriesIcon,
        filledIcon: DeliveriesFilledIcon
    },
    {
        title: 'Документы',
        href: '/documents',
        icon: DocumentsIcon,
        filledIcon: DocumentsFilledIcon
    },
    {
        title: 'Обьекты',
        href: '/objects',
        icon: ObjectsIcon,
        filledIcon: ObjectsFilledIcon
    },
    {
        title: 'Сотрудники и роли',
        href: '/members',
        icon: UsersIcon,
        filledIcon: UsersFilledIcon
    },
    {
        title: 'Профиль компании',
        href: '/company',
        icon: SettingsIcon,
        filledIcon: SettingsFilledIcon
    }
];