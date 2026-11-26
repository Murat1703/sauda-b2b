import cls from './DashboardMetrics.module.css'

type dashboardMetricsProps = {
    children:React.ReactNode
}

export default function DashboardMetrics({children}:dashboardMetricsProps){
    return(
        <div className={cls.dashboardMetricsWidget}>
            {children}
        </div>
    )
}