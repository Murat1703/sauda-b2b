'use client';

import { useState } from 'react';
import { authApi } from '../auth/api/auth.api';
import { getApiError } from '@/components/shared/api/errrors';

export function useSendOtp() {

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const sendOtp = async (phone: string) => {
        setIsLoading(true);
        setError('');

        try {
            const data = await authApi.sendOtp({ phone });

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
        sendOtp,
        isLoading,
        error,
        resetError
    };
}