'use client';

import { useState } from 'react';
import Button from '../../ui/Button';
import OtpInput from '../OtpInput';
import { useVerifyOtp } from '@/components/modules/auth/hooks/useVerifyOtp';
// import { verify } from 'crypto';
// import { verifyOtpAction } from '@/components/modules/auth/actions';


type Props = {
    phone: string;
    onSuccess: () => void;
};

export default function OtpFormPhoneStep({
    phone,
    onSuccess
}: Props) {

    const {
        verifyOtp,
        isLoading,
        error,
        resetError
    } = useVerifyOtp();

    const [code, setCode] = useState<string[]>(
        Array(4).fill('')
    );

    const [errMsg, setErrMsg] = useState('');

    const otp = code.join('');
    const isValid = /^\d{4}$/.test(otp);

    const handleSubmit = async() => {
        if (!isValid) {
            setErrMsg('Проверьте код потверждения');
            return;
        }

        if (isLoading) return;

        const result = await verifyOtp({
            phone,
            code: otp
        });

        if (result.success == false){
            setErrMsg(result.message)
        }

        if (result.success) {
            // Здесь будем устанавливать сессию.
            onSuccess();
            resetError();
        }



    };

    return (
        <>
            <OtpInput
                value={code}
                onChange={(value) => {
                    setCode(value);
                    setErrMsg('');
                }}
                invalid={errMsg.length > 0}
            />

            {errMsg && <p role="alert">{errMsg}</p>}

            <Button
                type="button"
                onClick={handleSubmit}
                disabled={!isValid}
            >
                <span>Подтвердить</span>
            </Button>
        </>
    );
}