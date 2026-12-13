export function formatGroupDate(date: string): string {
    const timezone = 'Asia/Almaty';

    const dateKey = (value: Date) =>
        value.toLocaleDateString('sv-SE', {
            timeZone: timezone
        });

    const today = new Date();
    const yesterday = new Date(today.getTime() - 86400000);
    const tomorrow = new Date(today.getTime() + 86400000);

    const formatted = new Intl.DateTimeFormat('ru-RU', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: timezone
    }).format(new Date(date));

    if (date === dateKey(today)) {
        return `${formatted}, сегодня`;
    }

    if (date === dateKey(yesterday)) {
        return `${formatted}, вчера`;
    }

    if (date === dateKey(tomorrow)) {
        return `${formatted}, завтра`;
    }

    return formatted;
}