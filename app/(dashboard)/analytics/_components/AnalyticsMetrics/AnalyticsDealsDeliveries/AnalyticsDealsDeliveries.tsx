import DashboardMetrics from "@/components/widgets/DashboardMetrics";
import type { AnalyticsDeliveryDiscipline } from "@/components/modules/types/analytics.types";
import Title from "@/components/shared/ui/Title";
import cls from './AnalyticsDealsDeliveries.module.css'
import { ChevronRightIcon } from "@/components/shared/ui/icons";

type Props ={
    delivery_discipline: AnalyticsDeliveryDiscipline
}

export default function AnalyticsDealsDeliveries({delivery_discipline}:Props){
    return(
        <DashboardMetrics>
            <Title as="h3" size="lg">
                Дисциплина поставок
            </Title>
            <ul className={cls.deliveryDisciplineList}>
                <li>
                    <div className={cls.metricCounter}>
                        <span 
                            style={{
                                color: delivery_discipline.on_time_percent <10
                                ? "#E52E2E":
                                (delivery_discipline.on_time_percent<= 50)? "#FF4614": "#009466"
                            }}
                        >{delivery_discipline?.on_time_percent}%</span>
                        <span>Поставки в срок</span>
                    </div>
                    <button>
                        <ChevronRightIcon />
                    </button>
                </li>
                <li>
                    <div className={cls.metricCounter}>
                        <span
                            style={{
                                color: delivery_discipline.late_percent <10
                                ? "#E52E2E":
                                (delivery_discipline.late_percent<= 50)? "#FF4614": "#009466"
                            }}
                        >{delivery_discipline?.late_percent}%</span>
                        <span>Опоздания по поставкам</span>
                    </div>
                    <button>
                        <ChevronRightIcon />
                    </button>
                </li>
                <li>
                    <div className={cls.metricCounter}>
                        <span
                            style={{
                                color: delivery_discipline.discrepancies_percent <10
                                ? "#E52E2E":
                                (delivery_discipline.discrepancies_percent<= 50)? "#FF4614": "#009466"
                            }}
                        >{delivery_discipline.discrepancies_percent}%</span>
                        <span>Расхождения и споры</span>
                    </div>
                    <button>
                        <ChevronRightIcon />
                    </button>
                </li>
            </ul>
        </DashboardMetrics>
    )
}