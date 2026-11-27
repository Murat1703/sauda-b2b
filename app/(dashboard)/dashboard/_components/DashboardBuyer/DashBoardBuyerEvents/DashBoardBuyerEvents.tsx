import Title from "@/components/shared/ui/Title";
import cls from './DashBoardBuyerEvents.module.css'
import DashboardMetrics from "@/components/widgets/DashboardMetrics";
import DashBoardBuyerEventItem from "./DashBoardBuyerEventItem/DashBoardBuyerEventItem";

type eventSubject = {
    type: string;
    id: number;
}

type event = {
    id: number;
    created_at: string;
    message: string;
    subject: eventSubject;
    type: string;
};

type eventProps = {
    events: event[]
}

export default function DashBoardBuyerEvents({events}: eventProps){
    console.log(events)
    return(
        <DashboardMetrics className={cls.eventsWrapper}>
            <Title as="h3" size="lg">
                Последние события
            </Title>
            <div className={cls.eventsList}>
                {events.map((item)=>(
                    <DashBoardBuyerEventItem event={item} key={item.id}/>
                ))}
            </div>
        </DashboardMetrics>
    )
}