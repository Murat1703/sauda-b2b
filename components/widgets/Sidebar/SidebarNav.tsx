'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { sidebarNavigation, sideBarSupplierNavigation } from './sidebar.config';
import { useAuthStore } from '@/stores/useAuthStore';
import cls from './Sidebar.module.css';

export default function SidebarNav() {
    const pathname = usePathname();

    const side = useAuthStore(state => state.user?.side);
    console.log(side)

    const navigation = side === 'supplier'
        ? sideBarSupplierNavigation
        : sidebarNavigation;

    if (!side) return null;
    return (
        <nav className={cls.navigation}>
            {navigation.map(item => {
                const Icon = item.icon;
                const FilledIcon = item.filledIcon;

                const isActive =
                    pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`${cls.link} ${
                            isActive ? cls.active : ''
                        }`}
                    >
                        {isActive ? <FilledIcon /> : <Icon />}
                        <span>{item.title}</span>
                    </Link>
                );
            })}
        </nav>
    );
}