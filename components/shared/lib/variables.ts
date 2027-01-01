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
export const responses_statuses = [{
    value: 'draft',
    label: 'Черновик'
},{
    value: 'submitted',
    label: 'Потвержден'
},{
    value: 'viewed',
    label: 'Просмотрен'
},{
    value: 'revision_requested',
    label: 'Отправлен на доработку'
},{
    value: 'rejected',
    label: 'Отменен'
},{
    value: 'selected',
    label: 'Выбран'
},{
    value: 'selected_partial',
    label: 'Выбран частично'
},{
    value: 'withdrawn',
    label: 'Отозван'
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
export const paymentStatuses = [
    {
        value: 'cancelled',
        label: "Отменено"
    },
    {
        value: 'paid',
        label: 'Оплачено'
    },
    {
        value: 'partially_paid',
        label: 'Частично оплачено'
    },
    {
        value:'planned',
        label: 'Запланировано'
    },
    {
        value:'on_confirmation"',
        label: 'На подтверждении'
    },
    {
        value:'sent_to_payment"',
        label: 'Отправлено на оплату'
    },
    {
        value:'invoice_rejected"',
        label: 'Счет отклонен'
    }

]
export const searchByList = [{
    value: 'number', 
    label: 'По № заявки'
},{
    value: 'title', 
    label: 'По названию заявки'
}]