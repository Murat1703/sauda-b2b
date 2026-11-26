import cls from './DashBoardBuyerDeals.module.css'
import DashboardMetrics from '@/components/widgets/DashboardMetrics';
import Title from '@/components/shared/ui/Title';
import SegmentedBar from '@/components/shared/ui/Dashboard/SegmentedBar';
import SegmentedList from '@/components/shared/ui/Dashboard/SegmentedList';
import ChevronRightIcon from '@/components/shared/ui/icons/ChevronRightIcon';
import { ChevronRightRedIcon } from '@/components/shared/ui/icons';

type dealsBreakDown = {
    awaiting_payment: number;
    in_progress: number;
    closed_today: number;
    rejected: number;
}

type dealsMetrics = {
    active: number;
    breakdown: dealsBreakDown;
    on_approval: number;
    problem: number;
}

type dealsProps = {
    deals: dealsMetrics | undefined
}

export default function DashBoardBuyerDeals({deals}: dealsProps){

    const deals_segments = [
        {
            label: 'Ожидают оплату',
            value: deals?.breakdown?.awaiting_payment,
            color: '#B467F7'
        },
        {
            label: 'В работе',
            value: deals?.breakdown?.in_progress,
            color: '#96B7F6'
        },
        {
            label: 'Закрыто сегодня',
            value: deals?.breakdown?.closed_today,
            color: '#5bb77f'
        },
        {
            label: 'Отклоненные',
            value: deals?.breakdown?.rejected,
            color: '#ff6767'
        }
    ];

    return(
                    <DashboardMetrics>
                        <Title as='h3' size='lg'>
                            Сделки
                        </Title>
                        <div className={cls.metricsGroup}>
                            <div className={cls.metricsBox}>
                                <Title as="h2" size="l">
                                    {deals?.active}
                                </Title>
                                <span>Активные</span>
                            </div>
                            <div className={cls.metricsBox}>
                                <div className={cls.metricsBoxTitle}>
                                    <Title as="h2" size="l">
                                        {deals?.on_approval}
                                    </Title>
                                    <button>
                                        <ChevronRightIcon />
                                    </button>
                                </div>
                                <span>На согласовании</span>
                            </div>
                            <div className={cls.metricsBox}>
                                <div className={cls.metricsBoxTitle}>
                                    <Title as="h2" size="l" className={cls.problem}>
                                        {deals?.problem}
                                    </Title>
                                    <button>
                                        <ChevronRightRedIcon />
                                    </button>
                                </div>
                                <span>Проблемные</span>
                            </div>
                        </div>
                        <div className={cls.metricsCounts}>
                            <SegmentedBar segments={deals_segments}/>
                            <SegmentedList segments={deals_segments} />
                        </div>

                    </DashboardMetrics>    )
}