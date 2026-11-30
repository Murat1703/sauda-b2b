'use client';

import { useState } from 'react';
import { authApi } from '@/components/modules/auth/api/auth.api';
import { useAuthStore } from '@/stores/useAuthStore';
import { getApiError } from '@/components/shared/api/errrors';

import type { UpdateProfilePayload } from
    '@/components/modules/auth/auth.types';

export function useUpdateProfile() {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const setUser = useAuthStore(state => state.setUser);

    const updateProfile = async (
        payload: UpdateProfilePayload
    ) => {
        setIsLoading(true);
        setError('');

        try {
            await authApi.updateProfile(payload);

            const updatedUser = await authApi.getMe();
            setUser(updatedUser);

            return updatedUser;

        } catch (err) {
            setError(getApiError(err));

            throw err;

        } finally {
            setIsLoading(false);
        }
    };

    return {
        updateProfile,
        isLoading,
        error
    };
}