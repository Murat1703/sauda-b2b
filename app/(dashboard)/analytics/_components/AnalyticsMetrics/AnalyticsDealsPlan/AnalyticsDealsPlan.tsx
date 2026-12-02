import Title from "@/components/shared/ui/Title";
import DashboardMetrics from "@/components/widgets/DashboardMetrics";
import type { AnalyticsPlanFact } from "@/components/modules/types/analytics.types";
import cls from './AnalyticsDealsPlan.module.css'


type AnalyticsPlanProps  = {
    plan_fact: AnalyticsPlanFact[]
}

export default function AnalyticsDealsPlan({plan_fact}:AnalyticsPlanProps){

    return(
        <DashboardMetrics>
            <Title as="h3" size="lg">
                План/факт по объемам
            </Title>
            <table className={cls.analyticsTable}>
                <thead>
                    <tr>
                        <th>
                            Объект
                        </th>
                        <th>
                            Требуется
                        </th>
                        <th>
                            В сделках
                        </th>
                        <th>
                            Принято
                        </th>
                        <th>
                            Прогресс
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {plan_fact.map((item, index)=>(
                        <tr key={index}>
                            <td>{item.object}</td>
                            <td>{item.required_percent}%</td>
                            <td>{item.in_deals_percent}%</td>
                            <td>{item.accepted_percent}%</td>
                            <td>
                                <div className={cls.barWrapper}>
                                    <span className={cls.bar}
                                    style={{
                                        width: `${item.accepted_percent}%`,
                                        height: "5px",
                                        background: item.accepted_percent < 10
                                            ? "#FF6767"
                                            : item.accepted_percent <= 50
                                                ? "#FFB067"
                                                : "#5BB77F"
                                    }} />
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </DashboardMetrics>
    )
}