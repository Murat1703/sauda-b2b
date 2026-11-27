export function formatRelativeDate(value: string): string {
    const date = new Date(value);
    const now = new Date();

    if (Number.isNaN(date.getTime())) return '—';

    const diffMs = now.getTime() - date.getTime();
    const diffMinutes = Math.floor(diffMs / 60_000);
    const diffHours = Math.floor(diffMinutes / 60);

    const today = new Date(now);
    today.setHours(0, 0, 0, 0);

    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const relative = new Intl.RelativeTimeFormat('ru-RU', {
        numeric: 'always',
    });

    if (diffMs < 0) {
        return date.toLocaleDateString('ru-RU');
    }

    if (diffMinutes < 1) {
        return 'Только что';
    }

    if (date >= today) {
        if (diffMinutes < 60) {
            return relative.format(-diffMinutes, 'minute');
        }

        return relative.format(-diffHours, 'hour');
    }

    if (date >= yesterday) {
        return 'Вчера';
    }

    return new Intl.DateTimeFormat('ru-RU', {
        day: 'numeric',
        month: 'short',
        ...(date.getFullYear() !== now.getFullYear()
            ? { year: 'numeric' }
            : {}),
    }).format(date).replace('.', '');
}