import cls from './StatusBadge.module.css'

type StatusBadgeProps = {
    status: {
        value: string;
        label: string;
    };
};

const statusColors: Record<string, string> = {
    accepted: 'success',
    paid: 'success',
    approved: 'success',
    on_confirmation: 'success',
    selected: 'success',
    closed: 'success',
    active: 'success',

    partially_accepted: 'warning',
    awaiting_payment: 'warning',
    partially_paid: 'warning',


    in_transit: 'purple',
    sent_to_payment: 'purple',
    submitted: 'purple',
    supplier_confirmation: 'purple',

    planned: 'info',
    invoiced: 'info',
    in_progress: 'info',
    revision_requested: 'info',

    rejected: 'error',
    invoice_rejected: 'error',
    overdue: 'error',
    discrepancies: 'error',
};


export default function StatusBadge({status}: StatusBadgeProps){
    const color = statusColors[status.value] ?? 'neutral';

    return(
        <span className={`${cls.status} ${cls[color]}`}>
            {status.label}
        </span>
    )
}