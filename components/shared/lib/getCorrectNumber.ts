export function getCorrectNumber(
    value: string | null,
    fallback: number
): number {
    const number = Number(value);

    return Number.isInteger(number) && number > 0
        ? number
        : fallback;
}