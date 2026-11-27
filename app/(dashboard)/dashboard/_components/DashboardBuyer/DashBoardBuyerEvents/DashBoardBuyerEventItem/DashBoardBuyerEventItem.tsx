import cls from './DashBoardBuyerEventItem.module.css'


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
                <span>{event.created_at}</span>
            </div>
        </div>

    )
}