// import 'server-only';
import { api } from '@/components/shared/api/client';
import type { SendOtpRequest, SendOtpResponse, VerifyOtpRequest, VerifyOtpResponse } from '../auth.types';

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


