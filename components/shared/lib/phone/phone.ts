export function validatePhone(phone: string): boolean {
    return /^7\d{9}$/.test(phone);
}

export function formatPhone(phone: string): string {
    return [
        phone.slice(0, 3),
        phone.slice(3, 6),
        phone.slice(6, 8),
        phone.slice(8, 10)
    ].filter(Boolean).join(' ');
}