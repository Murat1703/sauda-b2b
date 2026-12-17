import DashboardMetrics from "@/components/widgets/DashboardMetrics";
import cls from './DasboardDebts.module.css'
import Title from "@/components/shared/ui/Title";
import DashboardMetricsCounter from "@/components/widgets/DashboardMetrics/DashboardMetricsCounter";
import { formatNumber } from "@/components/shared/lib/counts/formatNumber";
import ChevronRightIcon from "@/components/shared/ui/icons/ChevronRightIcon";
import DashboardBuyerDebtsTable from "./DashboardBuyerDebtsTable/DashboardBuyerDebtsTable";
import type { BuyerDebt } from "@/components/modules/types/dashboard.buyer.types";
import Link from "next/link";

type debtsSummary = {
    current: number;
    issued: number;
    overdue: number;
}

type debtsMetrics = {
    items: unknown[];
    summary: debtsSummary;
}

type debtsProps = {
    debts: BuyerDebt
}

export default function DashboardDebts({debts}: debtsProps){
    

    return(
        <DashboardMetrics>
            <Title as='h3' size='lg'>
                Задолженность
            </Title>
            <div className={cls.dashboardDebtsMetricsWrapper}>
                <DashboardMetricsCounter>
                    <div className={cls.dashboardDebtsMetricsCounter}>
                        <Title as="h3" size="lg">
                            {formatNumber(debts.summary.current)} ₸
                        </Title>
                        <span>Текущая</span>
                    </div>
                    <button></button>
                </DashboardMetricsCounter>
                <DashboardMetricsCounter>
                    <Link href={`/payments/?status=planned`} className={cls.dashboardDebtsMetricsCounter}>
                        <Title as="h3" size="lg">
                            {formatNumber(debts.summary.issued)} ₸
                        </Title>
                        <span>Выставленная</span>
                    </Link>
                    <button>
                        <ChevronRightIcon />
                    </button>
                </DashboardMetricsCounter>
                <DashboardMetricsCounter>
                    <Link href={`/payments/?status=invoice_rejected`} className={cls.dashboardDebtsMetricsCounter}>
                        <Title as="h3" size="lg" className={cls.error}>
                            {formatNumber(debts.summary.overdue)} ₸
                        </Title>
                        <span>Просроченная</span>
                    </Link>
                    <button>
                        <ChevronRightIcon />
                    </button>
                </DashboardMetricsCounter>
            </div>
            <DashboardBuyerDebtsTable items={debts.items}/>
        </DashboardMetrics>
    )
}