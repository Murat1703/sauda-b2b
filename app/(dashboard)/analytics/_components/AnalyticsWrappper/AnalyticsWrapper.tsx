
import cls from './AnalyticsWrapper.module.css'

type AnalyticsWrapperProps = {
    children: React.ReactNode
}

export default function AnalyticsWrapper({children}:AnalyticsWrapperProps){
    return(
        <div className={cls.analyticsWrapper}>
            {children}
        </div>
    )
}