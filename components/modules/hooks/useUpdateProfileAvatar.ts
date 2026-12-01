'use client';

import { useMutation } from '@tanstack/react-query';
import { authApi } from '@/components/modules/auth/api/auth.api';
import { useAuthStore } from '@/stores/useAuthStore';
import { dashboardApi } from '@/api/dashboard.api';

export function useUpdateAvatar() {
    const setUser = useAuthStore(state => state.setUser);

    return useMutation({
        mutationFn: (file: File) =>
            dashboardApi.updateAvatar(file),

        onSuccess: async () => {
            const user = await authApi.getMe();
            setUser(user);
        }
    });
}