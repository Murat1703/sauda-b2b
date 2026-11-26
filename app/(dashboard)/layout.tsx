import type { ReactNode } from 'react';
import AuthGuard from '@/components/shared/auth/AuthGuard/AuthGuard';
import cls from './layout.module.css';
import Header from '@/components/widgets/Header';

export default function DashboardLayout({
    children
}: {
    children: ReactNode;
}) {
    return (
        <AuthGuard>
            <div className={cls.layout}>
                <Header />

                <aside>Sidebar</aside>

                <div className={cls.content}>

                    <main>{children}</main>
                </div>
            </div>
        </AuthGuard>
    );
}