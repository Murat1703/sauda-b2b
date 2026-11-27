import cls from './DashBoardBuyerSparkline.module.css';

type SparklineProps = {
    data: (number | null)[];
    width?: number;
    height?: number;
    color?: string;
    strokeWidth?: number;
};

export default function DashBoardBuyerSparkline({
    data,
    width = 148,
    height = 36,
    color = '#22966B',
    strokeWidth = 2,
}: SparklineProps) {

    const values = data.map(value => value ?? 0);

    if (values.length < 2) return null;

    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = max - min;

    const padding = strokeWidth / 2;

    const points = values.map((value, index) => {
        const x =
            padding +
            (index / (values.length - 1)) *
            (width - padding * 2);

        const y = range === 0
            ? height / 2
            : height - padding -
              ((value - min) / range) *
              (height - padding * 2);

        return `${x},${y}`;
    }).join(' ');

    return (
        <svg
            className={cls.sparkline}
            width={width}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
        >
            <polyline
                points={points}
                fill="none"
                stroke={color}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}