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

export type UpdateProfilePayload = {
    first_name?: string;
    last_name?: string;
    middle_name?: string | null;
};

export type Contacts = {
    type: string,
    value: string
}

export type ContactsResponse =  Contacts &{
    id: number,
}