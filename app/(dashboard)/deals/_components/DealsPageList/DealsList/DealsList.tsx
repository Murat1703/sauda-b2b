import type {DealsListResponse } from '@/components/modules/types/deals.types'
import DealListItem from '../DealListItem'
import Image from 'next/image'
import StatusBadge from '@/components/shared/ui/StatusBadge'
import { DeliveriesIcon, ShowMoreIcon,CommentIcon } from '@/components/shared/ui/icons'
import { formatNumber } from '@/components/shared/lib/counts/formatNumber'
import cls from './DealsList.module.css'
import { useDrawer } from '@/components/modules/hooks/useDrawer'
import DealItemDrawer from '../../DealItemDrawer'
import { Fragment } from 'react/jsx-runtime'
import DealsEmpty from '../DealsEmpty'
import type { DealDrawerTabItem } from '../../DealItemDrawer/DealDrawer.types'
import { useState } from 'react'

type Props ={
    dealsData: DealsListResponse
}

export default function DealsList({dealsData}:Props){

    const drawer = useDrawer();

    const handleOpenDrawer = (id:number)=>{
        drawer.open(id)
    }
    const [activeTab, setActiveTab] = useState<DealDrawerTabItem>('info');

    const handleOpenDrawerTab = (
        id: number,
        tab: DealDrawerTabItem = 'info'
    ) => {
        setActiveTab(tab);
        drawer.open(id);
    };


    return(
        <>
            {dealsData.data.map((deal, index)=>(
                <Fragment key={index}>
                    <DealListItem openDrawer={()=>handleOpenDrawer(deal.id)}>
                        <div className={cls.left}>
                                <div className={cls.dealItemTitle}>
                                    <span>{deal.number}</span>
                                    <div className={cls.objectInfo}>
                                        <span>{deal.object.display_name}</span>
                                        <span>{deal.responsible.short_name}</span>
                                    </div>
                                    <div className={cls.dealRfqInfo}>
                                        <span>
                                            {deal.rfq.number}:{deal.rfq.title}
                                        </span>
                                        <span>
                                            {deal.coverage.label}
                                        </span>
                                    </div>
                                    <div className={cls.dealObjectInfo}>
                                        <div className={cls.logo}>
                                            {deal.supplier.logo_url ? 
                                            <Image src={deal.supplier.logo_url} width={16} height={16} alt={deal.supplier.name}/>: ''
                                            }
                                        </div>
                                        <span>{deal.supplier.name}</span>
                                        <CommentIcon />
                                    </div>
                                </div>
                                <div className={cls.dealItemBudgetInfo}>
                                    <div className={cls.dealItemBudgetItem}>
                                        <span>Сумма</span>
                                        <span className={cls.sum}>{formatNumber(deal.items_amount)}</span>
                                    </div>
                                    <div className={cls.dealItemBudgetItem}>
                                        <span>Бюджет</span>
                                        <span>{formatNumber(deal.budget)}</span>
                                        {deal?.budget_deviation_percent > 0? <span className={cls.green}>(+{deal?.budget_deviation_percent}%)</span>: <span className={cls.red}>(-{deal?.budget_deviation_percent}%)`</span>}
                                    </div>
                                    <div className={cls.dealItemBudgetItem}>
                                        <span>Оплачено</span>
                                        <span >{formatNumber(deal.paid_amount)}</span>
                                    </div>
                                </div>
                        </div>
                        <div className={cls.right}>
                            <div className={cls.statusContent}>
                                    <StatusBadge status={deal.status}/>
                                    <ul>
                                        <li>
                                            <span>Поставки</span>
                                            <div>
                                                <span>{deal.deliveries.done}</span>
                                                <span>/{deal.deliveries.total}</span>
                                            </div>
                                        </li>
                                        <li>
                                            <span>Поставки</span>
                                            <div>
                                                <span>{deal.payments.done}</span>
                                                <span>/{deal.payments.total}</span>
                                            </div>
                                        </li>
                                    </ul>
                            </div>
                            <div className={cls.actions} onClick={(e)=>e.stopPropagation()}>
                                    <button onClick={()=>{
                                        handleOpenDrawerTab(deal.id, 'info')}
                                    }>
                                        <ShowMoreIcon />
                                    </button>
                                    <button onClick={()=>{ handleOpenDrawerTab(deal.id, 'deliveries')
                                        }}
                                    >
                                        <DeliveriesIcon />
                                    </button>
                            </div>
                        </div>
                    </DealListItem>


                </Fragment>
            ))}
            {dealsData.data.length==0 && <DealsEmpty />}
            {drawer.id !== null && 
            <DealItemDrawer activeTab={activeTab} onChangeTab={setActiveTab}  onClose={()=>drawer.close()} id={drawer.id}/>}

        </>
    )
}