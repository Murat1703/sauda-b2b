import Link from 'next/link'
import cls from './layout.module.css'
import GuestGuard from '@/components/shared/auth/GuestGuard'



type AuthLayoutProps = {
    children: React.ReactNode
}

export default function AuthLayout({children}: AuthLayoutProps){
    return(
        <GuestGuard>
            <main className={cls.authLayout}>
                <div className={cls.authWrapper}>
                    {children}
                </div>
                <footer className={cls.authBotttom}>
                    <Link href={'/'}>
                        Справка и поддержка
                    </Link>
                    <p>© Sauda Закупки 2024-2026</p>
                </footer>
            </main>
        </GuestGuard>
    )
}
