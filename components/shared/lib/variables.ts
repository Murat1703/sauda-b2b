export const statuses = [
    {
        value: 'draft',
        label: 'Черновик'
    },
    {
        value: 'on_approval',
        label: 'На согласовании'
    },
    {
        value: 'rejected',
        label: 'Отклонена'
    },
    {
        value: 'collecting',
        label: 'Идет прием откликов'
    },
    {
        value: 'summarizing',
        label: 'Подведение итогов'
    },
    {
        value: 'deal_approval',
        label: 'Согласование сделки'
    },
    {
        value: 'closed',
        label: 'Закрыта'
    },
    {
        value: 'cancelled',
        label: 'Отменена'
    }
]
export const sortByList = [
    {
        value: 'newest',
        label: 'Сначала новые'
    }, 
    {
        value: 'oldest',
        label: 'Сначала старые'
    }, 
    {
        value: 'deadline',
        label: 'По срокам поставки'
    }
]
export const sortByDealsListr = [
    {
        value: 'newest',
        label: 'Сначала новые'
    }, 
    {
        value: 'oldest',
        label: 'Сначала старые'
    }
]
export const dealsStatuses = [
    {
        value: 'cancelled',
        label: 'Отменена'
    },
    {
        value: 'in_progress',
        label: 'В работе'
    },
    {
        value: 'awaiting_payment',
        label: 'Ожидает оплаты'
    },
    {
        value: 'declined',
        label: 'Отклонено поставщиком'
    },
    {
        value: 'supplier_confirmation',
        label: 'На подтверждении поставщиком'
    },
    {
        value: 'rejected',
        label: 'Отклонена'
    },
    {
        value: 'closed',
        label: 'Закрыта'
    },
    {
        value: 'cancelled',
        label: 'Отменена'
    }
]

export const deliveryStatuses = [
    {
        value: 'in_transit',
        label: "В пути"
    },
    {
        value: 'planned',
        label: 'Запланировано'
    },
    {
        value: 'on_acceptance',
        label: 'На приемке'
    },
    {
        value:'accepted',
        label: 'Потверждено'
    },
    {
        value:'discrepancies',
        label: 'Расхождения'
    }
]