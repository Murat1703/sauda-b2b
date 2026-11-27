'use client'
import { useBuyerDashboard } from "@/components/modules/hooks/useBuyerDashboard"
import cls from './DashBoardBuyer.module.css'
import DashBoardBuyerDeliveries from "./DashBoardBuyerDeliveries";
import DashBoardBuyuerRfqs from "./DashBoardBuyerRfqs";
import DashBoardBuyerDeals from "./DashBoardBuyerDeals";
import DashboardDebts from "./DashboardBuyerDebts";


export default function DashboardBuyer(){

    const { data, isLoading, error } = useBuyerDashboard();    
    console.log(data)

    if (isLoading) return <span>Загрузка</span>
    if (error) return <span>{error}</span>

    return(
        <div className={cls.dashBoardBuyerWrapper}>
            <div className={cls.dashBoardMetricsContent}>
                <div className={cls.dashboardMetricsTop}>
                    <DashBoardBuyuerRfqs data={data?.rfqs}/>
                    <DashBoardBuyerDeals deals={data?.deals}/>
                </div>
                <DashBoardBuyerDeliveries deliveries={data?.deliveries_today}/>
                <DashboardDebts debts={data?.debt}/>
            </div>
            <div className={cls.dashBoardMetricsContent}></div>
        </div>
    )
}