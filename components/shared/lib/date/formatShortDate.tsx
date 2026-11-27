export function formatShortDate(date: string | Date = new Date()): string {
    return new Intl.DateTimeFormat('ru-RU', {
        day: 'numeric',
        month: 'short',
    })
        .format(new Date(date))
        .replace('.', '');
}