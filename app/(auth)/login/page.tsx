import { LoginForm } from '@/components/shared/auth/LoginForm'
import cls from './LoginPage.module.css'


///export const instant = false

export default function LoginPage(){
    return(
        <div className={cls.loginPageContent}>
            <LoginForm />
        </div>
    )
}