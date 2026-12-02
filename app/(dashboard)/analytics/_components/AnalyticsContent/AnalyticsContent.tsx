'use client'
import { useAnalytics } from '@/components/modules/hooks/useAnalytics'
import { useState } from 'react'
import { analyticsApi, type AnalyticsParams } from '@/api/analitycs.api'
import Title from '@/components/shared/ui/Title'
import cls from './AnalyticsContent.module.css'
import Button from '@/components/shared/ui/Button'
import { ExcelIcon } from '@/components/shared/ui/icons'
import AnalyticsFilters from '../AnalyticsFilters'
import AnalyticsMetrics from '../AnalyticsMetrics'

type Period = 'all' | 'year' | 'month' | 'custom';



export default function AnalyticsContent(){

    const [period, setPeriod] = useState<Period>('all');

    const {
        analytics: {
            data,
            isLoading,
            isError,
            error
        }
    } = useAnalytics({ period });


    // if (isLoading) {
    //     return <div>Загрузка аналитики...</div>;
    // }
    if (isError) {
        return(
            <span>{error.message}</span>
        )
    }
    if (!data) return;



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
            <AnalyticsFilters onChange={setPeriod} activePeriod={period}/>
            <AnalyticsMetrics data={data} />
        </div>
    )
}