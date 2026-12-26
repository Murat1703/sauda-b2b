'use client'
import Title from '@/components/shared/ui/Title'
import cls from './DealsPageContent.module.css'
import DealsPageList from '../DealsPageList'
import { useAuthStore } from '@/stores/useAuthStore'
import SupplierDeals from '../SupplierDeals/SupplierDeals'
import { useQueryTab } from '@/components/modules/hooks/useQueryTab'
import { dealTabFilter } from '../SupplierDeals/supplierDealsTabs.config'

export default function DealsPageContent(){

    const side = useAuthStore(state => state.user?.side);
    const { activeTab, setActiveTab } = useQueryTab(
        'all',
        dealTabFilter,
    );

    return(
        <div className={cls.dealsPageContent}>
            <Title as='h1' size='xl'>
                Сделки
            </Title>
            {side === 'buyer' &&  <DealsPageList />}
            {side === 'supplier' &&  <SupplierDeals />}
        </div>
    )
}