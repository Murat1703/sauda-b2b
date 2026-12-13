export function groupByDate<T>(
    items: T[],
    getDate: (item: T) => string
) {
    const groups = items.reduce<Record<string, T[]>>(
        (acc, item) => {
            const date = getDate(item).slice(0, 10);

            if (!acc[date]) {
                acc[date] = [];
            }

            acc[date].push(item);

            return acc;
        },
        {}
    );

    return Object.entries(groups)
        .sort(([a], [b]) => b.localeCompare(a))
        .map(([date, items]) => ({
            date,
            items
        }));
}