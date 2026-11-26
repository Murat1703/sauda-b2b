// import 'server-only';
import { api } from '@/components/shared/api/client';
import type { SendOtpRequest, SendOtpResponse, VerifyOtpRequest, VerifyOtpResponse } from '../auth.types';

export async function sendOtp(phone: string) {
    const response = await fetch(
        `${process.env.API_URL}/auth/otp/send`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({ phone }),
            cache: 'no-store'
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || 'Не удалось отправить код'
        );
    }

    return data;
}

export const authApi = {

    async sendOtp(payload: SendOtpRequest) {
        const { data } = await api.post<SendOtpResponse>(
            '/auth/otp/send',
            payload
        );
        return data;
    },

    async verifyOtp(payload: VerifyOtpRequest) {
        const { data } = await api.post<VerifyOtpResponse>(
            '/auth/otp/verify',
            payload
        );

        return data;
    }



};


