
'use client';
import cls from './LoginForm.module.css'
import { useState } from "react";
import Button from "../../ui/Button";
import { Input } from "../../ui/Input";
import { formatPhone, validatePhone } from '../../lib/phone/phone';
import { PhoneInputCloseIcon } from '../../ui/icons';
import { useSendOtp } from '@/components/modules/auth/hooks/useSendOtp';

type Props = {
    onSuccess: (phone: string) => void;
};

export default function LoginFormPhoneStep({onSuccess}: Props){

    const [phone, setPhone] = useState('');
    const [errMsg, setErrMsg] = useState('');


    const {
        sendOtp,
        isLoading,
        error,
        resetError
    } = useSendOtp();


    const isValid = validatePhone(phone);

    const handleChange = (value: string) => {
        let digits = value.replace(/\D/g, '');

        if (digits.length === 11 && /^[78]/.test(digits)) {
            digits = digits.slice(1);
        }

        setPhone(digits.slice(0, 10));
        setErrMsg('');
        resetError();

    };

    const handleSubmit = async() => {
        if (isLoading) return;

        if (!isValid) {
            setErrMsg("Проверьте номер телефона");
            return
        };

        const fullPhone = `+7${phone}`;

        const result = await sendOtp(fullPhone);
        if (result.success) {
            onSuccess(fullPhone);
        }


    };

    const errorMessage = errMsg || error;



    return(
        <>
            <div >
                <div className={`${cls.phoneInputWrapper} ${errMsg ? cls.errorBorder : ""}`}>
                    <span>+7</span>
                    <Input 
                        value={formatPhone(phone)}
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel-national"
                        onChange={(e)=>{handleChange(e.target.value); setErrMsg("")}}
                        placeholder="Номер телефона"
                        required
                    />
                    {phone.length > 0 &&
                        <button onClick={()=>{setPhone(""); setErrMsg("")}}>
                            <PhoneInputCloseIcon />
                        </button>
                    }
                </div>
                {errorMessage && <span className={cls.errorText} role='alert'>{errorMessage}</span>}
            </div>
            <Button 
                type={'button'} 
                onClick={handleSubmit}
                // disabled={!isValid}
            >
                <span>{isLoading? "Отправляем код...": "Войти"}</span>
            </Button>
        </>
    )
}