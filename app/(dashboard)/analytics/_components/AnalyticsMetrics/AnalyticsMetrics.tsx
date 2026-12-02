'use client'
import cls from './AnalyticsMetrics.module.css'
import { useAnalytics } from '@/components/modules/hooks/useAnalytics'
import AnalyticsDealsWidget from './AnalyticsDealsWidget/AnalyticsDealsWidget';
import AnalyticsDealsBudget from './AnalyticsDealsBudget/AnalyticsDealsBudget';
import AnalyticsDealsSuppliers from './AnalyticsDealsSuppliers/AnalyticsDealsSuppliers';
import AnalyticsDealsCategories from './AnalyticsDealsCategories/AnalyticsDealsCategories';
import AnalyticsDealsPlan from './AnalyticsDealsPlan';
import AnalyticsDealsDeliveries from './AnalyticsDealsDeliveries';
import { useState } from 'react';
import { AnalyticsParams } from '@/api/analitycs.api';
import type { AnalyticsResponse } from '@/components/modules/types/analytics.types';

type Props = {
    data: AnalyticsResponse
}

export default function AnalyticsMetrics({data}:Props){
    return(
        <div className={cls.analyticsMetrics}>
            <div className={cls.analyticsMetricsRow}>
                <AnalyticsDealsWidget deals={data.deals}/>
                <AnalyticsDealsBudget budget={data.budget}/>
            </div>
            <div className={cls.analyticsMetricsRow}>
                <AnalyticsDealsSuppliers suppliers={data.top_suppliers}/>
                <AnalyticsDealsCategories top_categories={data.top_categories}/>
            </div>
            <div className={cls.analyticsMetricsRow}>
                <AnalyticsDealsPlan plan_fact={data.plan_fact}/>
                <AnalyticsDealsDeliveries delivery_discipline={data.delivery_discipline}/>
            </div>
        </div>
    )
}