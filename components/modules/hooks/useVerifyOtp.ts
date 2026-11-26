'use client';

import { useState } from 'react';
import { authApi } from '../auth/api/auth.api';
import { getApiError } from '@/components/shared/api/errrors';
import type { VerifyOtpRequest } from '../auth/auth.types';
import { useAuthStore } from '@/stores/useAuthStore';

export function useVerifyOtp() {

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const verifyOtp = async (payload: VerifyOtpRequest) => {

        setIsLoading(true);
        setError('');

        

        try {
            const data = await authApi.verifyOtp(payload);
            useAuthStore.getState().setAccessToken(data.access_token);
            console.log('Token saved:', !!useAuthStore.getState().accessToken);

            console.log('Storage exists:', !!localStorage.getItem('auth-storage'));

            return {
                success: true as const,
                data
            };

        } catch (err) {
            const message = getApiError(err);

            setError(message);

            return {
                success: false as const,
                message
            };

        } finally {
            setIsLoading(false);
        }
    };

    const resetError = () => setError('');

    return {
        verifyOtp,
        isLoading,
        error,
        resetError
    };
}