'use client';

import { useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/useAuthStore';
import { useCurrentUser } from '@/components/modules/hooks/useCurrentUser';
import { useCounters } from '@/components/modules/hooks/useCounters';

export default function AuthGuard({
    children
}: {
    children: ReactNode
}) {
    const router = useRouter();

    const accessToken = useAuthStore((state) => state.accessToken);
    const hasHydrated = useAuthStore((state) => state.hasHydrated);

    useCurrentUser();
    useCounters();

    useEffect(() => {
        if (hasHydrated && !accessToken) {
            router.replace('/login');
        }
    }, [hasHydrated, accessToken, router]);

    if (!hasHydrated || !accessToken) {
        return null;
    }

    return children;
}