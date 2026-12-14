
import { useDashBoard } from "@/components/modules/hooks/useDashBoard"
import cls from './DashboardSupplier.module.css'

export default function DashboardSupplier(){

    const {dashboard} = useDashBoard();
    if (dashboard.isError) return <span>{dashboard.error.message}</span>
    if (dashboard.isLoading) return <span>Загрузка....</span>
    if (!dashboard.data) return

    console.log(dashboard.data)
    return(
        <div className={cls.dashboard}>
            <div className={cls.left}></div>
            <div className={cls.right}></div>
        </div>
    )
}