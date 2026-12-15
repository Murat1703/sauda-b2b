import DashboardMetrics from "@/components/widgets/DashboardMetrics"
import cls from './DashBoardBuyerToSign.module.css'
import Title from "@/components/shared/ui/Title"
import DashboardMetricsCounter from "@/components/widgets/DashboardMetrics/DashboardMetricsCounter"
import { ChevronRightWhiteIcon } from "@/components/shared/ui/icons"
import Link from "next/link"

type toSign = {
    deals: number,
    rfqs: number
}

type toSignProps = {
    toSign: toSign
}

export default function DashBoardBuyerToSign({toSign}: toSignProps){
    return(
        <DashboardMetrics className={cls.toSign}>
            <Link href={`/approvals/?tab=pending`} className={cls.titleBlock}>
                <Title as='h3' size='lg'>
                    На подпись
                </Title>
                <span>Руководитель отдела закупок</span>
            </Link>
            <Link href={`/approvals/?tab=pending`} className={cls.toSignCounters}>
                <DashboardMetricsCounter>
                    <div className={cls.dashBoardBuyerToSignCounter}>
                        <Title as="h2" size="l">
                            {toSign.rfqs}
                        </Title>
                        <span>Заявки</span>
                    </div>
                    <button>
                        <ChevronRightWhiteIcon />
                    </button>
                </DashboardMetricsCounter>
                <DashboardMetricsCounter>
                    <div className={cls.dashBoardBuyerToSignCounter}>
                        <Title as="h2" size="l">
                            {toSign.deals}
                        </Title>
                        <span>Сделки</span>
                    </div>
                    <button>
                        <ChevronRightWhiteIcon />
                    </button>
                </DashboardMetricsCounter>
            </Link>
        </DashboardMetrics>
    )
}