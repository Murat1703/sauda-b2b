'use client'
import { useBuyerDashboard } from "@/components/modules/hooks/useBuyerDashboard"
import cls from './DashBoardBuyer.module.css'
import DashboardMetrics from "@/components/widgets/DashboardMetrics";
import Title from "@/components/shared/ui/Title";
import SegmentedBar from "@/components/shared/ui/Dashboard/SegmentedBar";
import SegmentedList from "@/components/shared/ui/Dashboard/SegmentedList";
import ChevronRightIcon from "@/components/shared/ui/icons/ChevronRightIcon";
import { ChevronRightBlueIcon, ChevronRightRedIcon } from "@/components/shared/ui/icons";
import DashBoardBuyerDeliveries from "./DashBoardBuyerDeliveries";
import DashBoardBuyuerRfqs from "./DashBoardBuyerRfqs";
import DashBoardBuyerDeals from "./DashBoardBuyerDeals";


export default function DashboardBuyer(){

    const { data, isLoading, error } = useBuyerDashboard();    
    console.log(data)

    if (isLoading) return <span>Загрузка</span>
    if (error) return <span>{error}</span>

    const segments = [
        {
            label: 'С предложениями',
            value: data?.rfqs?.breakdown?.with_responses,
            color: '#96b7f6'
        },
        {
            label: 'Без предложений',
            value: data?.rfqs?.breakdown?.without_responses,
            color: '#dcdde0'
        },
        {
            label: 'Закрыто сегодня',
            value: data?.rfqs?.breakdown?.closed_today,
            color: '#5bb77f'
        },
        {
            label: 'Отклонено',
            value: data?.rfqs?.breakdown?.rejected,
            color: '#ff6767'
        }
    ];
    const deals_segments = [
        {
            label: 'Ожидают оплату',
            value: data?.deals?.breakdown?.awaiting_payment,
            color: '#B467F7'
        },
        {
            label: 'В работе',
            value: data?.deals?.breakdown?.in_progress,
            color: '#96B7F6'
        },
        {
            label: 'Закрыто сегодня',
            value: data?.deals?.breakdown?.closed_today,
            color: '#5bb77f'
        },
        {
            label: 'Отклоненные',
            value: data?.rfqs?.breakdown?.rejected,
            color: '#ff6767'
        }
    ];


    return(
        <div className={cls.dashBoardBuyerWrapper}>
            <div className={cls.dashBoardMetricsContent}>
                <div className={cls.dashboardMetricsTop}>
                    <DashBoardBuyuerRfqs data={data?.rfqs}/>
                    <DashBoardBuyerDeals deals={data?.deals}/>
                </div>
                <DashBoardBuyerDeliveries />
            </div>
            <div className={cls.dashBoardMetricsContent}></div>
        </div>
    )
}