'use client'
import { useBuyerDashboard } from "@/components/modules/hooks/useBuyerDashboard"
import cls from './DashBoardBuyer.module.css'
import DashBoardBuyerDeliveries from "./DashBoardBuyerDeliveries";
import DashBoardBuyuerRfqs from "./DashBoardBuyerRfqs";
import DashBoardBuyerDeals from "./DashBoardBuyerDeals";
import DashboardDebts from "./DashboardBuyerDebts";
import DashBoardBuyerToSign from "./DashBoardBuyerToSign";
import DashBoardBuyerBudget from "./DashBoardBuyerBudget";
import DashBoardBuyerEvents from "./DashBoardBuyerEvents";


export default function DashboardBuyer(){

    const { 
        dashBoardBuyer:{
        data : data,
        isLoading,
        isError, 
        error
    } } = useBuyerDashboard();  
    if (!data) return null;  

    if (isLoading) return <span>Загрузка</span>
    if (isError) return <span>{error.message}</span>

    console.log(data)

    return(
        <div className={cls.dashBoardBuyerWrapper}>
            <div className={cls.dashBoardMetricsContent}>
                <div className={cls.dashboardMetricsTop}>
                    <DashBoardBuyuerRfqs data={data.rfqs}/>
                    <DashBoardBuyerDeals deals={data.deals}/>
                </div>
                <DashBoardBuyerDeliveries deliveries={data.deliveries_today}/>
                <DashboardDebts debts={data.debt}/>
            </div>
            <div className={cls.dashBoardMetricsContent}>
                <DashBoardBuyerToSign toSign={data.to_sign}/>
                <DashBoardBuyerBudget budget={data.budget}/>
                <DashBoardBuyerEvents events={data.events} />
            </div>
        </div>
    )
}