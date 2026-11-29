import cls from './DashboardMetricsCounter.module.css'

type props = {
    children: React.ReactNode, 
    className?: string
}

export default function DashboardMetricsCounter({children, className}: props){
    return(
        <div className={`${cls.dashBoardMetricsCounterWrapper} ${className?? className}`}>
            {children}
        </div>
    )
}