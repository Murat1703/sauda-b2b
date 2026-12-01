'use client'
import DashboardMetrics from '@/components/widgets/DashboardMetrics';
import cls from './AnalyticsMetrics.module.css'
import { useAnalytics } from '@/components/modules/hooks/useAnalytics'
import Title from '@/components/shared/ui/Title';
import { formatNumber } from '@/components/shared/lib/counts/formatNumber';
import { CHART_COLORS } from './analyticsMetrics.config';


export default function AnalyticsMetrics(){

    const {
        analytics: {
            data,
            isLoading,
            isError,
            error
        }
    } = useAnalytics();


    if (isLoading) {
        return <div>Загрузка аналитики...</div>;
    }
    if (isError) {
        return(
            <span>{error.message}</span>
        )
    }
    if (!data) return;

    console.log(data)
    return(
        <div className={cls.analyticsMetrics}>
            <div className={cls.analyticsMetricsRow}>
                <DashboardMetrics>
                    <div className={cls.titleBlock}>
                        <Title as='h3' size="lg">
                            Cводка по сделкам
                        </Title>
                    </div>
                    <div className={cls.dealsTotal}>
                        <div className={cls.dealsTotalCount}>
                            <Title as='h2' size='l'>
                                {formatNumber(data.deals.total_amount)}₸
                            </Title>
                            <span>Общая сумма сделок</span>
                        </div>
                        <div className={cls.dealsTotalCount}>
                            <Title as='h2' size='l'>
                                {data.deals.closed_count}
                            </Title>
                            <span>Всего закрытых сделок</span>
                        </div>
                    </div>
                    <div className={cls.dealsObjects}>
                        <div className={cls.dealsObjectsStatusBar}>
                            {data.deals.by_object.map((item, index)=>    <span key={index} style={{width: item.share+"%", background: CHART_COLORS[          index % CHART_COLORS.length]}}></span>)}                          
                        </div>
                        <ul className={cls.dealsObjectsLegendsBar}>
                            {data.deals.by_object.map((item, index)=>(
                                <li key={item.name}>
                                    <div className={cls.objectsLegend}>
                                        <span style={{background: CHART_COLORS[          index % CHART_COLORS.length]}}></span>
                                        <span>{item.name}</span>
                                    </div>
                                    <span>{item.share}%</span>
                                    <span>{formatNumber(item.amount)}₸</span>
                                </li>

                            ))}
                        </ul>
                    </div>
                </DashboardMetrics>
                <DashboardMetrics>
                    test
                </DashboardMetrics>
            </div>
        </div>
    )
}