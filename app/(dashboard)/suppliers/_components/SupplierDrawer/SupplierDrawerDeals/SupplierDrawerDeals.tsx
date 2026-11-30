'use client'

import cls from './SupplierDrawerDeals.module.css'
import { useSupplierDeals } from '@/components/modules/hooks/useSuppliersDeals'
import Title from '@/components/shared/ui/Title'
import StatusBadge from '@/components/shared/ui/StatusBadge'
import { ShowMoreIcon } from '@/components/shared/ui/icons'

type props = {
    id: number
}

export default function SupplierDrawerDeals({id}:props){
    const {data, isLoading, error} = useSupplierDeals(id)

    if (isLoading) return;
    if (error) return <span>{error}</span>
    console.log('deals tab data = ',data)
    return(
        <div className={cls.supplierDrawerResponses}>
            <div className={cls.supplierResponsesList}>
                <Title as='h4' size='md'>
                    Активные
                </Title>
                <ul className={cls.list}>
                    {data?.data.filter(item=>item.status.value !== 'cancelled').length == 0 &&
                    <p>
                        Нет данных для отображения
                    </p>}
                    {data?.data
                    .filter(item => item.status.value!=='rejected' && item.status.value!=='closed')
                    .map((item)=>(
                        <li key={item.id} className={cls.listItem}>
                            <div className={cls.listItemTitle}>
                                <div className={cls.listItemTitleContent}>
                                    <div>
                                        <span>{item.rfq.number}</span>
                                        <span>{item.supplier.name}</span>
                                    </div>
                                    <span>{item.rfq.title}</span>
                                </div>
                            </div>
                            <div className={cls.listItemStatus}>
                                <StatusBadge status={item.status}/>
                            </div>
                            <button>
                                <ShowMoreIcon />
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
            <div className={cls.supplierResponsesList}>
                <Title as='h4' size='md'>
                    Архивные
                </Title>
                <ul className={cls.list}>
                    {data?.data.filter(item=>item.status.value == 'rejected' || item.status.value == 'closed').length == 0 &&
                    <p>
                        Нет данных для отображения
                    </p>}
                    {data?.data
                    .filter(item => item.status.value=='rejected' || item.status.value == 'closed')
                    .map((item)=>(
                        <li key={item.id} className={cls.listItem}>
                            <div className={cls.listItemTitle}>
                                <div className={cls.listItemTitleContent}>
                                    <div>
                                        <span>{item.rfq.number}</span>
                                        <span>{item.supplier.name}</span>
                                    </div>
                                    <span>{item.rfq.title}</span>
                                </div>
                            </div>
                            <div className={cls.listItemStatus}>
                                <StatusBadge status={item.status}/>
                            </div>
                            <button>
                                <ShowMoreIcon />
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}