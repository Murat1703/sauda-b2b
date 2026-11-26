'use client';

import { useEffect } from 'react';
import { useAuthStore } from '@/stores/useAuthStore';
import { authApi } from '../auth/api/auth.api';

export function useCurrentUser() {
    const accessToken = useAuthStore(state => state.accessToken);
    const hasHydrated = useAuthStore(state => state.hasHydrated);
    const user = useAuthStore(state => state.user);
    const setUser = useAuthStore(state => state.setUser);

    useEffect(() => {
        if (!hasHydrated || !accessToken) return;

        let cancelled = false;

        authApi.getMe()
            .then(data => {
                if (!cancelled) setUser(data);
            })
            .catch(console.error);

        return () => {
            cancelled = true;
        };
    }, [hasHydrated, accessToken, setUser]);

    return user;
}