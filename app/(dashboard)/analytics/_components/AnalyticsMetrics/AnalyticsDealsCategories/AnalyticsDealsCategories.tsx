import DashboardMetrics from "@/components/widgets/DashboardMetrics";
import type { AnalyticsCategory } from "@/components/modules/types/analytics.types";
import cls from './AnalyticsDealsCategories.module.css'
import Title from "@/components/shared/ui/Title";
import { CHART_COLORS } from "../analyticsMetrics.config";
import CircleChart from "./CircleChart/CircleChart";

type AnalyticsDealsCategoriesProps = {
    top_categories: AnalyticsCategory[]
}

export default function AnalyticsDealsCategories({top_categories}:AnalyticsDealsCategoriesProps){

    const chartItems = top_categories.map((item, index) => ({
        name: item.name,
        value: item.count,
        color: CHART_COLORS[index % CHART_COLORS.length]
    }));


    return(
        <DashboardMetrics>
            <Title as="h3" size="lg">
                Топ категорий
            </Title>
            <div className={cls.topCategoriesChartWrapper}>
                <div>
                    <CircleChart
                        items={chartItems}            
                        size={80}
                        strokeWidth={18}
                    />
                </div>
                <ul className={cls.topCategoriesLegendsList}>
                    {top_categories.map((item, index)=>(
                        <li key={index}>
                            <span style={{background: CHART_COLORS[index % CHART_COLORS.length] }}></span>
                            <span>{item.name}</span>
                            <span>{item.count}</span>
                        </li>

                    ))}
                </ul>
            </div>

        </DashboardMetrics>
    )
}