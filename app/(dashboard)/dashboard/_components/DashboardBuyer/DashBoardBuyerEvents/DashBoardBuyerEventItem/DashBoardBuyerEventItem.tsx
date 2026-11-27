import cls from './DashBoardBuyerEventItem.module.css'
import { formatRelativeDate } from '@/components/shared/lib/date/formatRelativeDate';


type EventSubject = {
    type: string;
    id: number;
};

type DashboardEvent = {
    id: number;
    type: string;
    message: string;
    subject: EventSubject;
    created_at: string;
};


type eventProps = {
    event: DashboardEvent
}

export default function DashBoardBuyerEventItem({event}:eventProps){
    return(
        <div className={cls.eventRow}>
            <div className={cls.eventContent}>
                <span>{event.type}</span>
                <span>{event.message}</span>
                <span>{formatRelativeDate(event.created_at)}</span>
            </div>
        </div>

    )
}