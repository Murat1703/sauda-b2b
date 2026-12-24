
import { useDashBoard } from "@/components/modules/hooks/useDashBoard"
import cls from './DashboardSupplier.module.css'
import DashboardResponses from "./DashBoardResponses";
import DashBoardDeals from "./DashBoardDeals";
import DashBoardSupplierDeliveries from "./DashBoardSupplierDeliveries";
import DashBoardSupplierApproval from "./DashBoardSupplierApproval";
import DashBoardSupplierEvents from "./DashBoardSupplierEvents";

export default function DashboardSupplier(){

    const {dashboard} = useDashBoard();
    if (dashboard.isError) return <span>{dashboard.error.message}</span>
    if (dashboard.isLoading) return <span>Загрузка....</span>
    if (!dashboard.data) return

    return(
        <div className={cls.dashboard}>
            <div className={cls.left}>
                <div className={cls.top}>
                    <DashboardResponses responses={dashboard.data.responses}/>
                    <DashBoardDeals deals={dashboard.data.deals}/>
                </div>
                <div className={cls.bottom}>
                    <DashBoardSupplierDeliveries deliveries={dashboard.data.deliveries_today}/>
                </div>
            </div>
            <div className={cls.right}>
                <DashBoardSupplierApproval 
                    dealsCount={dashboard.data.deals.awaiting_confirmation}
                    deliveryCount={dashboard.data.deliveries_today.summary.on_acceptance}
                />
                <DashBoardSupplierEvents events={dashboard.data.events}/>
            </div>
        </div>
    )
}