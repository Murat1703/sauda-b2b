import cls from './DashboardMetricsCounter.module.css'

type props = {
    children: React.ReactNode
}

export default function DashboardMetricsCounter({children}: props){
    return(
        <div className={`${cls.dashBoardMetricsCounterWrapper} `}>
            {children}
        </div>
    )
}