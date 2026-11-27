import DashboardMetrics from "@/components/widgets/DashboardMetrics";
import cls from './DashBoardBuyerBudget.module.css'
import Title from "@/components/shared/ui/Title";
import { formatNumber } from "@/components/shared/lib/counts/formatNumber";
import DashBoardBuyerSparkline from "./DashBoardBuyerSparkline";
import { BuyerBudget } from "@/components/modules/types/dashboard.buyer.types";




type budgetProps = {
    budget:BuyerBudget
}

export default function DashBoardBuyerBudget({budget}:budgetProps){
    return(
        <DashboardMetrics className={`${cls.dashBoardBuyerBudget} ${cls.budgetWrapper}` }>
            <Title as="h3" size="lg">
                Освоение бюджета
            </Title>
            <div className={cls.budgetRows}>
                <div>
                    <span>Потрачнено</span>
                    <span>{formatNumber(budget.spent)} ₸</span>
                </div>
                <div>
                    <span>Заложено</span>
                    <span>{formatNumber(budget.planned)} ₸</span>
                </div>
            </div>
            <Title as="h3" size="lg">
                Экономия к бюджету
            </Title>
            <div className={cls.economyInfo}>
                <div className={cls.economyInfoCounters}>
                    <Title as="h2" size='l'>
                        {budget.savings_percent}%
                    </Title>
                    <span>Экономия за текущий месяц</span>
                </div>
                <div className={cls.economyChart}>
                    <div>
                        <DashBoardBuyerSparkline 
                            data={budget.trend.map(item => item.savings_percent)}
                        />
                    </div>
                    <span>Тенденция экономии по сделкам за 30 дней</span>
                </div>
            </div>
        </DashboardMetrics>
    )
}