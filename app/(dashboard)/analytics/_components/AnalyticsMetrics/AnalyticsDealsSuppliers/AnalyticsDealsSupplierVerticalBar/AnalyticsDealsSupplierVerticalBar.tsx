import cls from './AnalyticsDealsSupplierVerticalBar.module.css';

import type {
    AnalyticsSupplierItem,
    AnalyticsTopSuppliers
} from '@/components/modules/types/analytics.types';

import { CHART_COLORS } from '../../analyticsMetrics.config';

import {
    getChartScale,
    formatAxisValue
} from './AnalyticsVerticalBarChart.utils';

type Props = {
    items: AnalyticsTopSuppliers;
    mode: 'amount' | 'count';
};

export default function AnalyticsDealsSupplierVerticalBar({
    items,
    mode
}: Props) {

    const maxValue = Math.max(
        0,
        ...items.by_amount.map(item => item[mode])
    );

    const { max, ticks } = getChartScale(maxValue);

    return (
        <div className={cls.chart}>

            <div className={cls.chartArea}>

                {/* Горизонтальные линии */}

                <div className={cls.grid}>
                    {ticks.map(tick => (
                        <div
                            key={tick}
                            className={cls.gridLine}
                        />
                    ))}
                </div>

                {/* Вертикальные столбцы */}

                <div className={cls.bars}>
                    {items.by_amount.map((item, index) => (
                        <div
                            key={item.supplier.id}
                            className={cls.bar}
                            style={{
                                height: `${item[mode] / max * 100}%`,

                                backgroundColor: CHART_COLORS[
                                    index % CHART_COLORS.length
                                ]
                            }}
                            title={`${item.supplier.name}: ${item[mode]}`}
                        />
                    ))}
                </div>

            </div>

            <div className={cls.axis}>
                {ticks.map(tick => (
                    <span
                        key={tick}
                        className={cls.axisValue}
                    >
                        {formatAxisValue(tick, mode, max)}
                    </span>
                ))}
            </div>

        </div>
    );
}