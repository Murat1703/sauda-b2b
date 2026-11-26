'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { sidebarNavigation } from './sidebar.config';
import cls from './Sidebar.module.css';

export default function SidebarNav() {
    const pathname = usePathname();

    return (
        <nav className={cls.navigation}>
            {sidebarNavigation.map(item => {
                const Icon = item.icon;
                const FilledIcon = item.filledIcon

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
                        {isActive ?<FilledIcon /> :<Icon />}
                        <span>{item.title}</span>
                    </Link>
                );
            })}
        </nav>
    );
}