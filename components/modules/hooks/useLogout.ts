'use client';

import { useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '@/stores/useAuthStore';
import { useRouter } from 'next/navigation';

export function useLogout() {
    const queryClient = useQueryClient();
    const router = useRouter();

    const logout = useAuthStore(state => state.logout);

    const handleLogout = async () => {
        logout();

        await queryClient.cancelQueries();

        queryClient.clear();

        router.replace('/login');
    };

    return handleLogout;
}