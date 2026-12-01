import Title from '@/components/shared/ui/Title'
import cls from './AnalyticsContent.module.css'
import Button from '@/components/shared/ui/Button'
import { ExcelIcon } from '@/components/shared/ui/icons'
import AnalyticsFilters from '../AnalyticsFilters'
import AnalyticsMetrics from '../AnalyticsMetrics'

export default function AnalyticsContent(){
    return(
        <div className={cls.analyticsContent}>
            <div className={cls.titleBlock}>
                <Title as='h1' size='xl'>
                    Аналитика
                </Title>
                <Button>
                    <ExcelIcon />
                    <span>Экспорт в Excel</span>
                </Button>
            </div>
            <AnalyticsFilters />
            <AnalyticsMetrics />
        </div>
    )
}