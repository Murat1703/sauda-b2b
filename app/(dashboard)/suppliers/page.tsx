'use client'

import Title from '@/components/shared/ui/Title';
import cls from './SuppliersPage.module.css'
import { Metadata } from 'next';
import Button from '@/components/shared/ui/Button';
import { EmailIconWhite } from '@/components/shared/ui/icons';
import PageContent from '@/components/shared/ui/PageContent';
import { useQueryTab } from '@/components/modules/hooks/useQueryTab';
import Tabs from '@/components/shared/ui/Tabs';
import { tabs, supplierFilters } from './suppliers.config';
import { useSuppliers } from '@/components/modules/hooks/useSuppliers';
import SuppliersList from './_components/SuppliersList';

// export const metadata: Metadata = {
//   title: "Sauda B2B - Поставщики",
//   description: "Список поставщиков с кем вы работаете"
// };

export default function Suppliers() {
    const { activeTab, setActiveTab } = useQueryTab(
        'all',
        supplierFilters,
    );

  const { data, isLoading, error } = useSuppliers(activeTab);
  if (!data) return

  // console.log(data)

  const supplierTabs = tabs.map(tab => ({
      ...tab,
      count: data?.tabs[tab.value] ?? 0,
  }));


  return (
    <div className={cls.suppliersPage}>
        <div className={cls.suppliersTitleBlock}>
          <Title as='h1' size='xl'>
            Поставщики
          </Title>
          <Button>
            <EmailIconWhite />
            <span>Пригласить поставщика</span>
          </Button>
        </div>
        <PageContent>
          <Tabs 
              items={supplierTabs}
              value={activeTab}
              onChange={setActiveTab}
          />
          <SuppliersList suppliers={data.data}/>
        </PageContent>
    </div>
  );
}
