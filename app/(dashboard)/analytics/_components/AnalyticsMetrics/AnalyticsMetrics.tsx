'use client'
import DashboardMetrics from '@/components/widgets/DashboardMetrics';
import cls from './AnalyticsMetrics.module.css'
import { useAnalytics } from '@/components/modules/hooks/useAnalytics'
import Title from '@/components/shared/ui/Title';
import { formatNumber } from '@/components/shared/lib/counts/formatNumber';
import { CHART_COLORS } from './analyticsMetrics.config';
import AnalyticsDealsWidget from './AnalyticsDealsWidget/AnalyticsDealsWidget';
import AnalyticsDealsBudget from './AnalyticsDealsBudget/AnalyticsDealsBudget';
import AnalyticsDealsSuppliers from './AnalyticsDealsSuppliers/AnalyticsDealsSuppliers';
import AnalyticsDealsCategories from './AnalyticsDealsCategories/AnalyticsDealsCategories';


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
                <AnalyticsDealsWidget deals={data.deals}/>
                <AnalyticsDealsBudget budget={data.budget}/>
            </div>
            <div className={cls.analyticsMetricsRow}>
                <AnalyticsDealsSuppliers suppliers={data.top_suppliers}/>
                <AnalyticsDealsCategories top_categories={data.top_categories}/>
            </div>
        </div>
    )
}