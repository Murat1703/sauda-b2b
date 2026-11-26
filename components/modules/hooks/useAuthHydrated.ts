'use client';

import { useEffect, useState } from 'react';
import { useAuthStore } from '@/stores/useAuthStore';

export function useAuthHydrated() {
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        const unsubscribe = useAuthStore.persist.onFinishHydration(
            () => setHydrated(true)
        );

        setHydrated(useAuthStore.persist.hasHydrated());

        return unsubscribe;
    }, []);

    return hydrated;
}