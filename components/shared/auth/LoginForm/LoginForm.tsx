'use client'
import { useRouter } from 'next/navigation';
import { useState } from 'react'
import { ArrowBackIcon, LogoIcon } from '../../ui/icons'
import cls from './LoginForm.module.css'
import LoginFormPhoneStep from './LoginFormPhoneStep'
import OtpFormPhoneStep from './OtpFormPhoneStep'
import { formatPhone } from '../../lib/phone/phone'


type AuthStep = 'phone' | 'otp';

export default function LoginForm(){

    const router = useRouter();

    const [step, setStep] = useState<AuthStep>('phone');
    const [phone, setPhone] = useState('');

    const handlePhoneSuccess = (phone: string) => {
        setPhone(phone);
        setStep('otp');
    };

    const handleOtpSuccess = () => {
        router.replace('/dashboard');
    };


    return(
        <form className={cls.loginForm} onSubmit={(e)=>e.preventDefault()}>
            <div className={cls.logoWrapper}>
                {step == 'otp' 
                && 
                <button onClick={()=>setStep('phone')}>
                    <ArrowBackIcon />
                </button>}
                <div className={cls.logo}>
                    <span>Sauda</span>
                    <span className={cls.logoCircle}>
                        <LogoIcon />
                    </span>
                    <span>Закупки</span>
                </div>
                {step == 'otp' && <button></button>}
            </div>
            <div className={cls.loginInfo}>
                <h3>
                    {step == 'phone' && "Войдите в аккаунт"}
                    {step == 'otp' && "Введите код из SMS"}
                </h3>
                {step=='phone' && 
                    <p>
                        Введите ваш номер телефона, чтобы <br/>авторизоваться на площадке.
                    </p>
                }
                {step=='otp' && 
                    <p>
                        Отправили на ваш номер {phone} <br/>CМС-код для проверки номера.
                    </p>
                }

            </div>
            <div className={cls.formActions}>
                {step == 'phone' && <LoginFormPhoneStep onSuccess={handlePhoneSuccess}/>}
                {step == 'otp' && <OtpFormPhoneStep phone={phone} onSuccess={handleOtpSuccess}/>}
            </div>
        </form>
    )
}