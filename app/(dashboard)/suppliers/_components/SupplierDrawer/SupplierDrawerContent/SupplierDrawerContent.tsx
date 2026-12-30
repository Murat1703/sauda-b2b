'use client'
import cls from './SupplierDrawerContent.module.css'
import { supplierDrawerTabs, allowedDrawerTabs } from '../supplierDrawer.config'
import { useQueryTab } from '@/components/modules/hooks/useQueryTab';
import Tabs from '@/components/shared/ui/Tabs';
import SupplierDrawerInfo from '../SupplierDrawerInfo';
import Title from '@/components/shared/ui/Title';
import { SupplierInfo } from '../../../suppliers.types';
import CategoryBadge from '@/components/shared/ui/CategoryBadge';
import SupplierDrawerResponses from '../SupplierDrawerResponses';
import SupplierDrawerDeals from '../SupplierDrawerDeals';

type props = {
    id: number, 
    data: SupplierInfo
}

export default function SupplierDrawerContent({id, data}:props){

    const { activeTab, setActiveTab } = useQueryTab(
        'info',
        allowedDrawerTabs,
        'supplier_tab'
    );
    
    return(
        <div className={`${cls.supplierDrawerContent} ${(activeTab=='responses'  || activeTab=='deals')? cls.responsesDrawerContent: ''}`}>
            <Tabs 
                items={supplierDrawerTabs}
                value={activeTab}
                onChange={setActiveTab}
            />
            <div className={cls.scrolled}>
                {activeTab == 'info' && <SupplierDrawerInfo id={id}/>}
                {activeTab == 'responses' && <SupplierDrawerResponses id={id}/>}
                {activeTab == 'deals' && <SupplierDrawerDeals id={id}/>}
                <div className={cls.supplierDrawerInfoItem}>
                    <Title as='h4' size='md'>
                        Категории
                    </Title>
                    <div className={cls.categoriesList}>
                        {data.categories.map((category, index)=>{
                            return(
                            <CategoryBadge 
                                key={index}
                                category={category.name} 
                            />
                        )
                        })}
                    </div>
                </div>
                <div className={cls.supplierDrawerInfoItem}>
                    <Title as='h4' size='md'>
                        О поставщике
                    </Title>
                    <div>
                        <p>{data.about}</p>
                    </div>
                </div>
                <div className={cls.supplierDrawerInfoItem}>
                    <Title as='h4' size='md'>
                        Вложения
                    </Title>
                    <ul className={cls.attachments}>
                        {data.attachments.length==0 && <li>Вложений нет</li>}
                    </ul>
                </div>
            </div>
        </div>
    )
}