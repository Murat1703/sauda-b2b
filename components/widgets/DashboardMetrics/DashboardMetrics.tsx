import cls from './DashboardMetrics.module.css'

type dashboardMetricsProps = {
    className?: string;
    children:React.ReactNode
}

export default function DashboardMetrics({className, children}:dashboardMetricsProps){
    return(
        <div className={`${cls.dashboardMetricsWidget} ${className ?? ''}`} >
            {children}
        </div>
    )
}