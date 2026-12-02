
'use client'
import DashboardMetrics from "@/components/widgets/DashboardMetrics";
import type { AnalyticsTopSuppliers } from "@/components/modules/types/analytics.types";
import cls from './AnalyticsDealsSuppliers.module.css'
import Title from "@/components/shared/ui/Title";
import { useState } from "react";
import { formatNumber } from "@/components/shared/lib/counts/formatNumber";
import { CHART_COLORS } from "../analyticsMetrics.config";
import AnalyticsDealsSupplierVerticalBar from "./AnalyticsDealsSupplierVerticalBar/AnalyticsDealsSupplierVerticalBar";

type AnalyticsDealsSuppliersProps = {
    suppliers: AnalyticsTopSuppliers
}
type SupplierBy = 'by_amount' | 'by_count';

export default function AnalyticsDealsSuppliers({suppliers}:AnalyticsDealsSuppliersProps){

    const [supplierBy, setSupplierBy] = useState<SupplierBy>('by_amount');

    return(
        <DashboardMetrics>
            <div className={cls.analyticsSuppliersTitleBlock}>
                <Title as="h3" size="lg">
                    Топ поставщиков
                </Title>
                <div className={cls.analyticsSuppliersBy}>
                    <button 
                        className={supplierBy === 'by_amount' ? cls.active : ''}
                        onClick={() => setSupplierBy('by_amount')}
                    >
                        <span>Сумма, ₸ </span>
                    </button>
                    <button 
                        className={supplierBy === 'by_count' ? cls.active : ''}
                        onClick={() => setSupplierBy('by_count')}
                    >
                        <span>Кол-во, шт </span>
                    </button>
                </div>
            </div>
            <div className={cls.analyticsSuppliersInfo}>
                <ul className={cls.analyticsSuppliersList}>
                    {supplierBy == 'by_amount' && 
                        suppliers.by_amount.map((item, index)=>(
                            <li key={index}>
                                <div className={cls.analyticsSuppliersLegend}>
                                    <span style={{background: CHART_COLORS[index % CHART_COLORS.length]}}></span>
                                    <span>{item.supplier.name}</span>
                                </div>
                                <span>{item.count}</span>
                                <span>{formatNumber(item.amount)} ₸</span>
                            </li>

                        ))
                    }
                    {supplierBy == 'by_count' && 
                        suppliers.by_count.map((item, index)=>(
                            <li key={index}>
                                <div className={cls.analyticsSuppliersLegend}>
                                    <span style={{background: CHART_COLORS[index % CHART_COLORS.length]}}></span>
                                    <span>{item.supplier.name}</span>
                                </div>
                                <span>{item.count}</span>
                                <span>{formatNumber(item.amount)} ₸</span>
                            </li>
                        ))
                    }
                </ul>
                <AnalyticsDealsSupplierVerticalBar 
                    items={suppliers}
                    mode={supplierBy === 'by_amount' ? 'amount' : 'count'}
                />
            </div>
        </DashboardMetrics>
    )
}