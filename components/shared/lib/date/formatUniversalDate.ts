export function formatUniversalDate(date: string | Date): string {
    return new Intl.DateTimeFormat('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: '2-digit',
        timeZone: 'Asia/Almaty'
    }).format(new Date(date));
}