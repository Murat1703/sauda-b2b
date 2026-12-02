export function getChartScale(maxValue: number) {
    const segments = 3;

    const rawStep = Math.max(1, maxValue / segments);

    const magnitude = Math.pow(
        10,
        Math.floor(Math.log10(rawStep))
    );

    const normalized = rawStep / magnitude;

    const niceStep =
        normalized <= 1 ? 1 :
        normalized <= 2 ? 2 :
        normalized <= 5 ? 5 : 10;

    const step = niceStep * magnitude;

    const max = step * segments;

    const ticks = Array.from(
        { length: segments + 1 },
        (_, index) => max - index * step
    );

    return { max, step, ticks };
}

export function formatAxisValue(
    value: number,
    mode: 'amount' | 'count',
    max: number
): string {

    if (mode === 'count') {
        return String(value);
    }

    if (max >= 1_000_000) {
        return `${value / 1_000_000} млн`;
    }

    if (max >= 1_000) {
        return `${value / 1_000} тыс`;
    }

    return String(value);
}