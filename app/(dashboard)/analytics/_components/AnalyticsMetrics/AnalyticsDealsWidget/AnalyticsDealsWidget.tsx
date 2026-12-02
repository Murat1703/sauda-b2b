import DashboardMetrics from "@/components/widgets/DashboardMetrics";
import type { AnalyticsDeals } from "@/components/modules/types/analytics.types";
import Title from "@/components/shared/ui/Title";
import { formatNumber } from "@/components/shared/lib/counts/formatNumber";
import { CHART_COLORS } from "../analyticsMetrics.config";
import cls from './AnalyticsDealsWidget.module.css'

type AnalyticsDealsProps = {
    deals: AnalyticsDeals
}

export default function AnalyticsDealsWidget({deals}: AnalyticsDealsProps){
    return(
        <DashboardMetrics>
            <div className={cls.titleBlock}>
                <Title as='h3' size="lg">
                    Cводка по сделкам
                </Title>
            </div>
            <div className={cls.dealsTotal}>
                <div className={cls.dealsTotalCount}>
                    <Title as='h2' size='l'>
                        {formatNumber(deals.total_amount)}₸
                    </Title>
                    <span>Общая сумма сделок</span>
                </div>
                <div className={cls.dealsTotalCount}>
                    <Title as='h2' size='l'>
                        {deals.closed_count}
                    </Title>
                    <span>Всего закрытых сделок</span>
                </div>
            </div>
            <div className={cls.dealsObjects}>
                <div className={cls.dealsObjectsStatusBar}>
                    {deals.by_object.map((item, index)=> 
                    <span 
                        key={index} 
                        style={{width: item.share+"%", background: CHART_COLORS[index % CHART_COLORS.length]}} 
                    />)}                          
                </div>
                <ul className={cls.dealsObjectsLegendsBar}>
                    {deals.by_object.map((item, index)=>(
                        <li key={item.name}>
                            <div className={cls.objectsLegend}>
                                <span 
                                    style={{background: CHART_COLORS[index % CHART_COLORS.length]}}
                                />
                                <span>{item.name}</span>
                            </div>
                            <span>{item.share}%</span>
                            <span>{formatNumber(item.amount)}₸</span>
                        </li>
                    ))}
                </ul>
            </div>
        </DashboardMetrics>

    )
}