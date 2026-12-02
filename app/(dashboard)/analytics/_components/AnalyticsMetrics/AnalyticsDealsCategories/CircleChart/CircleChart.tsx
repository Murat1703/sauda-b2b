import cls from './CircleChart.module.css';
import type { CircleChartProps } from './CircleChart.types';

export default function CircleChart({
    items,
    size = 132,
    strokeWidth = 18
}: CircleChartProps) {

    const center = size / 2;
    const radius = (size - strokeWidth) / 2;

    const total = items.reduce(
        (sum, item) => sum + item.value,
        0
    );

    const segments = items.map((item, index) => {
        const percent = total > 0
            ? item.value / total * 100
            : 0;

        const offset = total > 0
            ? items
                .slice(0, index)
                .reduce((sum, prev) => sum + prev.value, 0)
                / total * 100
            : 0;

        return {
            ...item,
            percent,
            offset
        };
    });

    return (
        <svg
            className={cls.chart}
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            role="img"
            aria-label="Кольцевая диаграмма"
        >
            <circle
                cx={center}
                cy={center}
                r={radius}
                fill="none"
                stroke="#E9EBE9"
                strokeWidth={strokeWidth}
            />

            {segments.map(item => (
                <circle
                    key={item.name}
                    cx={center}
                    cy={center}
                    r={radius}
                    fill="none"
                    stroke={item.color}
                    strokeWidth={strokeWidth}
                    pathLength={100}
                    strokeDasharray={`${item.percent} ${100 - item.percent}`}
                    strokeDashoffset={-item.offset}
                    transform={`rotate(-90 ${center} ${center})`}
                >
                    <title>
                        {item.name}: {item.value}
                    </title>
                </circle>
            ))}
        </svg>
    );
}