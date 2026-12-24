'use client'
import { useAnalytics } from '@/components/modules/hooks/useAnalytics'
import { useState } from 'react'
import Title from '@/components/shared/ui/Title'
import cls from './AnalyticsContent.module.css'
import Button from '@/components/shared/ui/Button'
import { ExcelIcon } from '@/components/shared/ui/icons'
import AnalyticsFilters from '../AnalyticsFilters'
import AnalyticsMetrics from '../AnalyticsMetrics'
import { useAnalitycFilters } from '@/components/modules/hooks/useAnalitycFilters'
import { getApiError } from '@/components/shared/api/errrors'

type Period = 'all' | 'year' | 'month' | 'custom';



export default function AnalyticsContent(){
    const {filters} = useAnalitycFilters();

    const [dateFrom, setDateFrom] = useState(filters.from ?? '');
    const [dateTo, setDateto] = useState(filters.to ?? '');

    const [period, setPeriod] = useState<Period>(filters.period ?? 'all');


    const {
        analytics: {
            data,
            isLoading,
            isError,
            error
        }, 
        analyticsExport
    } = useAnalytics({ 
        period,         
        from: period === 'custom' ? dateFrom || undefined : undefined,
        to: period === 'custom' ? dateTo || undefined : undefined,
     });

    // if (isLoading) {
    //     return <div>Загрузка аналитики...</div>;
    // }
    if (isError) {
        return(
            <span>{getApiError(error)}</span>
        )
    }
    if (!data) return;

    const handleExport = () =>{
        analyticsExport.mutate()
    }

    return(
        <div className={cls.analyticsContent}>
            <div className={cls.titleBlock}>
                <Title as='h1' size='xl'>
                    Аналитика
                </Title>
                <Button onClick={handleExport} className={cls.exportBtn}>
                    <ExcelIcon />
                    <span>Экспорт в Excel</span>
                </Button>
            </div>
            <AnalyticsFilters 
                onChange={setPeriod} 
                activePeriod={period}
                dateFrom={dateFrom}
                dateTo={dateTo}
                changeDateFrom={setDateFrom}
                changeDateTo={setDateto}
            />
            <AnalyticsMetrics data={data} />
        </div>
    )
}