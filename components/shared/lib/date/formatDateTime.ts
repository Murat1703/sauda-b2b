export function formatDateTime(value: string): string {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return '—';

    const formattedDate = date.toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'Asia/Almaty'
    }).replace(' г.', '');

    const formattedTime = date.toLocaleTimeString('ru-RU', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Asia/Almaty'
    });

    return `${formattedDate}, в ${formattedTime}`;
}