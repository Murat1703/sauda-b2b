import DashboardMetrics from "@/components/widgets/DashboardMetrics"
import Title from "@/components/shared/ui/Title"
import cls from './DashBoardBuyerRfqs.module.css'
import SegmentedBar from "@/components/shared/ui/Dashboard/SegmentedBar"
import SegmentedList from "@/components/shared/ui/Dashboard/SegmentedList"
import ChevronRightIcon from "@/components/shared/ui/icons/ChevronRightIcon"
import { ChevronRightBlueIcon } from "@/components/shared/ui/icons"



type rfqsBreakDown = {
    without_responses: number;
    with_responses: number;
    closed_today: number;
    rejected: number;
}

type rfqsMetrics = {
    active: number;
    breakdown: rfqsBreakDown;
    new_responses: number;
    on_approval: number;
}

type rfqsProps = {
    data: rfqsMetrics | undefined
}
export default function DashBoardBuyuerRfqs({data}: rfqsProps){

    const segments = [
        {
            label: 'С предложениями',
            value: data?.breakdown?.with_responses,
            color: '#96b7f6'
        },
        {
            label: 'Без предложений',
            value: data?.breakdown?.without_responses,
            color: '#dcdde0'
        },
        {
            label: 'Закрыто сегодня',
            value: data?.breakdown?.closed_today,
            color: '#5bb77f'
        },
        {
            label: 'Отклонено',
            value: data?.breakdown?.rejected,
            color: '#ff6767'
        }
    ];
    return(
        <DashboardMetrics>
            <Title as='h3' size='lg'>
                Заявки
            </Title>
            <div className={cls.metricsGroup}>
                <div className={cls.metricsBox}>
                    <Title as="h2" size="l">
                        {data?.active}
                    </Title>
                    <span>Активные</span>
                </div>
                <div className={cls.metricsBox}>
                    <div className={cls.metricsBoxTitle}>
                        <Title as="h2" size="l">
                            {data?.on_approval}
                        </Title>
                        <button>
                            <ChevronRightIcon />
                        </button>
                    </div>
                    <span>На согласовании</span>
                </div>
                <div className={cls.metricsBox}>
                    <div className={cls.metricsBoxTitle}>
                        <Title as="h2" size="l" className={cls.newResponses}>
                            {data?.new_responses}
                        </Title>
                        <button>
                            <ChevronRightBlueIcon />
                        </button>
                    </div>
                    <span>Новые отклики</span>
                </div>
            </div>
            <div className={cls.metricsCounts}>
                <SegmentedBar segments={segments}/>
                <SegmentedList segments={segments} />
            </div>
        </DashboardMetrics>

    )
}