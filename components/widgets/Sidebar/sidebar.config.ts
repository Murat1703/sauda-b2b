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
    SuppliersFilledIcon,
    InvitesIcon,
    InvitesFilledIcon,
    ResponsesIcon,
    ResponsesFilledIcon,
    PaymentIcon,
    PaymentFilledIcon,
    SupplierResponsesIcon,
    SupplierResponsesFilledIcon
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
        href: '/deliveries',
        icon: DeliveriesIcon,
        filledIcon: DeliveriesFilledIcon
    },
    {
        title: 'Оплаты',
        href: '/payments',
        icon: PaymentIcon,
        filledIcon: PaymentFilledIcon,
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

export const sideBarSupplierNavigation = [
    {
        title: 'Главная',
        href: '/dashboard',
        icon: HomeIcon,
        filledIcon: HomeIconFilled
    },

    {
        title: 'Заявки',
        href: '/rfqs',
        icon: LeadsIcon,
        filledIcon: LeadsFilledIcon
    },
    {
        title: 'Приглашения',
        href: '/supplier/rfqs',
        icon: InvitesIcon,
        filledIcon: InvitesFilledIcon
    },
    {
        title: 'Отклики',
        href: '/supplier/responses',
        icon: SupplierResponsesIcon,
        filledIcon: SupplierResponsesFilledIcon,
    },
    {
        title: 'Сделки',
        href: '/deals',
        icon: DealsIcon,
        filledIcon: DealsFilledIcon
    },
    {
        title: 'Поставки',
        href: '/deliveries',
        icon: DeliveriesIcon,
        filledIcon: DeliveriesFilledIcon
    },
    {
        title: 'Оплаты и счета',
        href: '/payment',
        icon: PaymentIcon,
        filledIcon: PaymentFilledIcon
    },
    {
        title: 'Документы',
        href: '/documents',
        icon: DocumentsIcon,
        filledIcon: DocumentsFilledIcon
    },
    {
        title: 'Сотрудники',
        href: '/members',
        icon: UsersIcon,
        filledIcon: UsersFilledIcon
    },
    {
        title: 'Склады самовывоза',
        href: '/warehouse',
        icon: SettingsIcon,
        filledIcon: SettingsFilledIcon
    },
    {
        title: 'Профиль компании',
        href: '/company',
        icon: SettingsIcon,
        filledIcon: SettingsFilledIcon
    }

]