'use client'
import { useSupplierResponses } from '@/components/modules/hooks/useSupplierResponses'
import cls from './SupplierDrawerResponses.module.css'
import Title from '@/components/shared/ui/Title'
import { ShowMoreIcon } from '@/components/shared/ui/icons'
import StatusBadge from '@/components/shared/ui/StatusBadge'
import Link from 'next/link'

type props = {
    id: number
}

export default function SupplierDrawerResponses({id}:props){

    const {data, isLoading, error} = useSupplierResponses(id);

    if (isLoading) return <span>Загрузка...</span>

    console.log('data, responses', data)
    return(
        <div className={cls.supplierDrawerResponses}>
            <div className={cls.supplierResponsesList}>
                <Title as='h4' size='md'>
                    Активные
                </Title>
                <ul className={cls.list}>
                    {data?.data.filter(item=>item.status.value !== 'rejected').length == 0 &&
                    <p>
                        Нет данных для отображения
                    </p>}
                    {data?.data
                    .filter(item => item.status.value!=='rejected')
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
                            <Link href={`/rfqs/?id=${item.rfq.id}`}>
                                <ShowMoreIcon />
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
            <div className={cls.supplierResponsesList}>
                <Title as='h4' size='md'>
                    Архивные
                </Title>
                <ul className={cls.list}>
                    {data?.data.filter(item=>item.status.value == 'rejected').length == 0 &&
                    <p>
                        Нет данных для отображения
                    </p>}
                    {data?.data
                    .filter(item => item.status.value=='rejected')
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
                            <Link href={`/rfqs/?id=${item.rfq.id}`}>
                                <ShowMoreIcon />
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}