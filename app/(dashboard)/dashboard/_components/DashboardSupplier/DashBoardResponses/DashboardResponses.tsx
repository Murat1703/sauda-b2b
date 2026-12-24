import {  SupplierResponsesCount } from "@/components/modules/types/responses.types";
import Title from "@/components/shared/ui/Title";
import DashboardMetrics from "@/components/widgets/DashboardMetrics";
import cls from './DashboardResponses.module.css'
import SegmentedBar from "@/components/shared/ui/Dashboard/SegmentedBar";
import SegmentedList from "@/components/shared/ui/Dashboard/SegmentedList";

type Props = {
    responses: SupplierResponsesCount
}
export default function DashboardResponses({responses}:Props){
    const segments = [
        {
            label: 'Черновик',
            value: responses.draft,
            color: '#DCDDE0'
        },
        {
            label: 'Отклоненные',
            value: responses.rejected,
            color: '#FF6767'
        },
        {
            label: 'Вернули на доработку',
            value: responses.revision_requested,
            color: '#FFB067'
        },
        {
            label: 'Выбран',
            value: responses.selected,
            color: '#5BB77F'
        },
        {
            label: 'Потвержден',
            value: responses.submitted,
            color: '#5BB77F'
        },
        {
            label: 'Просмотрен',
            value: responses.viewed,
            color: '#96B7F6'
        }
    ];
    return(
        <DashboardMetrics>
            <Title as="h3" size="md" className={cls.title}>
                Отклики
            </Title>
            <div className={cls.metricsCount}>
                <Title as="h2" size="l">
                    22
                </Title>
                <span>Активные</span>
            </div>
            <div className={cls.responsesMetrics}>
                <SegmentedBar segments={segments}/>
                <SegmentedList segments={segments} />
            </div>
        </DashboardMetrics>
    )
}