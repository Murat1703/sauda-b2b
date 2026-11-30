// import 'server-only';
import { api } from '@/components/shared/api/client';
import type { SendOtpRequest, SendOtpResponse, VerifyOtpRequest, VerifyOtpResponse } from '../auth.types';
import type { User } from '@/stores/useAuthStore';
import type { UpdateProfilePayload } from '../auth.types';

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
    },

    async getMe() {
        const { data } = await api.get<User>('/procurement/me');
        return data;
    },

    async updateProfile(payload: UpdateProfilePayload) {
        const { data } = await api.patch(
            '/procurement/me/profile',
            payload
        );

        return data;
    }



};


