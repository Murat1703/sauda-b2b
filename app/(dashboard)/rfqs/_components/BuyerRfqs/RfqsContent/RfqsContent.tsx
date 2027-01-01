'use client'
import Title from '@/components/shared/ui/Title'
import cls from './RfqsContent.module.css'
import { PlusIcon } from '@/components/shared/ui/icons'
import Link from 'next/link'
import { useAuthStore } from '@/stores/useAuthStore'
import SupplierRfqsList from '../../SupplierRfqs/SupplierRfqsList'
import BuyerRfqs from '../BuyerRfqs'

export default function RfqsContent(){
    const side = useAuthStore(state => state.user?.side);
    return(
        <div className={cls.rgfqsContent}>
            <div className={cls.rfqsTitleBlock}>
                <Title as='h1' size='xl'>
                    Заявки
                </Title>
                {side === 'buyer' && 
                <Link href={'/rfqs/make-rfqs'}>
                    <PlusIcon />
                    <span>Создать заявку</span>
                </Link>}
            </div>
            {side==='buyer' && <BuyerRfqs />}
            {side==='supplier' && <SupplierRfqsList />}
        </div>
    )
}