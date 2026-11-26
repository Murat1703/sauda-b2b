import type { ReactNode } from 'react';
import AuthGuard from '@/components/shared/auth/AuthGuard/AuthGuard';
import cls from './layout.module.css';
import Header from '@/components/widgets/Header';
import Sidebar from '@/components/widgets/Sidebar';

export default function DashboardLayout({
    children
}: {
    children: ReactNode;
}) {
    return (
        <AuthGuard>
            <div className={cls.layout}>
                <Header />
                <div className={cls.content}>
                    <Sidebar />
                    <main>{children}</main>
                </div>
            </div>
        </AuthGuard>
    );
}