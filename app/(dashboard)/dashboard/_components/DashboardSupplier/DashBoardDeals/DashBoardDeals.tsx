import Title from "@/components/shared/ui/Title";
import DashboardMetrics from "@/components/widgets/DashboardMetrics";
import cls from './DashBoardDeals.module.css'
import { SupplierDealsCount } from "@/components/modules/types/deals.types";
import SegmentedBar from "@/components/shared/ui/Dashboard/SegmentedBar";
import SegmentedList from "@/components/shared/ui/Dashboard/SegmentedList";

type Props = {
    deals: SupplierDealsCount 
}

export default function DashBoardDeals({deals}:Props){

    const segments = [
        {
            label: 'Ожидаем потверждения',
            value: deals.awaiting_confirmation,
            color: '#B467F7'
        },
        {
            label: 'Ожидаем оплаты',
            value: deals.awaiting_payment,
            color: '#5BB77F'
        },
        {
            label: 'В работе',
            value: deals.in_progress,
            color: '#96B7F6'
        },
        {
            label: 'Закрыты, сегодня',
            value: deals.closed,
            color: '#5BB77F'
        },
    ];

    return(
        <DashboardMetrics>
            <Title as="h3" size="md" className={cls.title}>
                Сделки
            </Title>
            <div className={cls.metricsContent}>
                <div className={cls.metricsItem}>
                    <Title as="h2" size="l">
                        6
                    </Title>
                    <span>Активные</span>
                </div>
                <div className={cls.metricsItem}>
                    <Title as="h2" size="l">
                        3
                    </Title>
                    <span>На потверждении</span>
                </div>
                <div className={cls.metricsItem}>
                    <Title as="h2" size="l" className={cls.problem}>
                        3
                    </Title>
                    <span>Проблемные</span>
                </div>
            </div>
            <div className={cls.metricsSegments}>
                <SegmentedBar segments={segments}/>
                <SegmentedList segments={segments}/>
            </div>
        </DashboardMetrics>
    )
}