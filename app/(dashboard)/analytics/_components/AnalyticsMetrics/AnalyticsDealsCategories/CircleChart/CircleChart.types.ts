export type CircleChartItem = {
    name: string;
    value: number;
    color: string;
};

export type CircleChartProps = {
    items: CircleChartItem[];
    size?: number;
    strokeWidth?: number;
};