export function cleanParams<T extends object>(params: T) {
    return Object.fromEntries(
        Object.entries(params).filter(([_, value]) =>
            value !== undefined &&
            value !== null &&
            value !== '' &&
            !(Array.isArray(value) && value.length === 0)
        )
    ) as Partial<T>;
}