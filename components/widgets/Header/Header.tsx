import { LogoIcon } from '@/components/shared/ui/icons'
import cls from './Header.module.css'
import Link from 'next/link'
import ProfileNavigation from './ProfileNavigation'

export default function Header(){
    return(
        <header className={cls.header}>
            <div className={cls.headerContent}>
                <Link href={'/dashboard'} className={cls.logo}>
                    <span>Sauda</span>
                    <span>
                        <LogoIcon/>
                    </span>
                    <span>Закупки</span>
                </Link>
                <ProfileNavigation />
            </div>
        </header>
    )
}