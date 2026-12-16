import DashboardMetrics from "@/components/widgets/DashboardMetrics"
import Title from "@/components/shared/ui/Title"
import { formatShortDate } from "@/components/shared/lib/date/formatShortDate"
import cls from './DashBoardBuyerDeliveries.module.css'
import DashboardMetricsCounter from "@/components/widgets/DashboardMetrics/DashboardMetricsCounter"
import ChevronRightIcon from "@/components/shared/ui/icons/ChevronRightIcon"
import DashboardBuyerDeliveriesTable from "./DashboardBuyerDeliveriesTable"
import { BuyerDeliveriesToday } from "@/components/modules/types/dashboard.buyer.types"
import Link from "next/link"

// type buyerDeliveries = {
//     summary: {
//         on_acceptance: number;
//         planned: number;
//         accepted: number;
//         discrepancies: number;
//     };
//     items: unknown[];
// }

type buyerDeliveriesProps = {
    deliveries: BuyerDeliveriesToday
}

export default function DashBoardBuyerDeliveries({deliveries}:buyerDeliveriesProps){
    return(
        <DashboardMetrics className={cls.deliveriesWrapper}>
            <Title as='h3' size='lg'>
                Поставки на {formatShortDate()}, сегодня
            </Title>
            <div className={cls.deliveriesMetricsWrapper}>
                <DashboardMetricsCounter>
                    <Link href={`/deliveries/?tab=active`} className={`${cls.counterBox} ${deliveries.summary.on_acceptance ==0 ? cls.zero: ''}`}>
                        <Title as="h3" size="lg">
                            {deliveries.summary.on_acceptance}
                        </Title>
                        <span>В пути</span>
                    </Link>
                    <button>
                        <ChevronRightIcon />
                    </button>
                </DashboardMetricsCounter>
                <DashboardMetricsCounter>
                    <div className={`${cls.counterBox}  ${deliveries.summary.planned ==0 ? cls.zero: ''}`}>
                        <Title as="h3" size="lg">
                            {deliveries.summary.planned}
                        </Title>
                        <span>Запланировано</span>
                    </div>
                    <button>
                        <ChevronRightIcon />
                    </button>
                </DashboardMetricsCounter>
                <DashboardMetricsCounter>
                    <div className={`${cls.counterBox}  ${deliveries.summary.accepted ==0 ? cls.zero: ''}`}>
                        <Title as="h3" size="lg">
                            {deliveries.summary.accepted}
                        </Title>
                        <span>Принято</span>
                    </div>
                    <button>
                        <ChevronRightIcon />
                    </button>
                </DashboardMetricsCounter>
                <DashboardMetricsCounter >
                    <div className={`${cls.counterBox} ${cls.error} ${deliveries.summary.discrepancies ==0 ? cls.zero: ''}`}>
                        <Title as="h3" size="lg">
                            {deliveries.summary.discrepancies}
                        </Title>
                        <span>Расхождения</span>
                    </div>
                    <button>
                        <ChevronRightIcon />
                    </button>
                </DashboardMetricsCounter>
            </div>
            <DashboardBuyerDeliveriesTable items={deliveries?.items}/>
        </DashboardMetrics>
    )
}