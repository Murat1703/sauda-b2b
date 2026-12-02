import DashboardMetrics from "@/components/widgets/DashboardMetrics";
import cls from './AnalyticsDealsBudget.module.css'
import type { AnalyticsBudget } from "@/components/modules/types/analytics.types";
import Title from "@/components/shared/ui/Title";
import { formatNumber } from "@/components/shared/lib/counts/formatNumber";
import DashBoardBuyerSparkline from "@/app/(dashboard)/dashboard/_components/DashboardBuyer/DashBoardBuyerBudget/DashBoardBuyerSparkline";



type AnalyticsDealsBudgetProps = {
    budget: AnalyticsBudget
}

export default function AnalyticsDealsBudget({budget}:AnalyticsDealsBudgetProps){
    return(
        <DashboardMetrics className={cls.budgetWrapper}>
            <Title as="h3" size="lg">
                Освоение бюджета
            </Title>
            <div className={cls.budgetInfo}>
                <div className={cls.budgetInfoItem}>
                    <span>Потрачено</span>
                    <span className={cls.budgetSpent}>{formatNumber(budget.spent)}₸</span>
                </div>
                <div className={cls.budgetInfoItem}>
                    <span>Заложено</span>
                    <span className={cls.budgetPlanned}>{formatNumber(budget.planned)}₸</span>
                </div>
            </div>
            <Title as="h3" size="lg">
                Экономия к бюджету
            </Title>
            <div className={cls.budgetEconomy}>
                <div>
                    <Title as="h4" size="lg">
                        {budget.savings_percent}%
                    </Title>
                    <span>Экономия за все время</span>
                </div>
                <div className={cls.bugetEconomySparkLine}>
                    <DashBoardBuyerSparkline data={budget.trend.map(item => item.savings_percent)}/>
                    <span>Тенденция экономии по сделкам,за все время</span>
                </div>
            </div>
        </DashboardMetrics>
    )
}