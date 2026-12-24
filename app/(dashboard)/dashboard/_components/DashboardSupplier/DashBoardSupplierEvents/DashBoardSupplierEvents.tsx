import Title from "@/components/shared/ui/Title";
import DashboardMetrics from "@/components/widgets/DashboardMetrics";
import cls from './DashBoardSupplierEvents.module.css'
import type{ DashBoardSupplierEvent } from "@/components/modules/types/dashboard.supplier.types";
import DashBoardSupplierEventItem from "./DashBoardSupplierEventItem";
type Props = {
    events: DashBoardSupplierEvent[]
}
export default function DashBoardSupplierEvents({events}:Props){
    return(
        <DashboardMetrics className={cls.eventsWrapper}>
            <Title as="h3" size="lg">
                Последние события
            </Title>
            <ul className={cls.eventsList}>
                {events.map((event)=>(
                    <DashBoardSupplierEventItem event={event} key={event.id}/>
                ))}
            </ul>
        </DashboardMetrics>
    )
}