'use client';

import { useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/useAuthStore';

export default function GuestGuard({
    children
}: {
    children: ReactNode
}) {
    const router = useRouter();

    const accessToken = useAuthStore((state) => state.accessToken);
    const hasHydrated = useAuthStore((state) => state.hasHydrated);

    useEffect(() => {
        if (hasHydrated && accessToken) {
            router.replace('/dashboard');
        }
    }, [hasHydrated, accessToken, router]);

    if (!hasHydrated || accessToken) {
        return null;
    }

    return children;
}