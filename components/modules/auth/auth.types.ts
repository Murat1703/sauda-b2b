export type SendOtpRequest = {
    phone: string;
};

export type SendOtpResponse = {
    message: string;
};

export type VerifyOtpRequest = {
    phone: string;
    code: string;
};

export type VerifyOtpResponse = {
    token_type: 'Bearer';
    access_token: string;
    next_step: string;
};