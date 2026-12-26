import Title from '@/components/shared/ui/Title'
import cls from './SupplierReponsesListItem.module.css'
import type { SupplierResponseItem } from '@/components/modules/types/responses.types'
import StatusBadge from '@/components/shared/ui/StatusBadge'
import Image from 'next/image'
import { formatUniversalDate } from '@/components/shared/lib/date/formatUniversalDate'
import { formatNumber } from '@/components/shared/lib/counts/formatNumber'
import { formatDateTime } from '@/components/shared/lib/date/formatDateTime'
import { CommentIcon, EditIcon, FavoriteIcon } from '@/components/shared/ui/icons'

type Props = {
    openDrawer: ()=>void,
    closeDrawer: ()=>void,
    response: SupplierResponseItem
}

export default function SupplierReponsesListItem({openDrawer, closeDrawer, response}:Props){
    return(
        <li className={cls.item} onClick={openDrawer}>
            <div className={cls.itemInfo}>
                <div className={cls.itemTitle}>
                    <div className={cls.itemTitleTop}>
                        <div>
                            <div className={cls.rfqStatus}>
                                <span>{response.rfq.number}</span>
                                <StatusBadge status={response.rfq.status}/>
                            </div>
                            <div className={cls.logoWrapper}>
                                <div className={cls.logo}>
                                    {response.rfq.buyer.logo_url && <Image 
                                        src={response.rfq.buyer.logo_url} 
                                        alt={response.rfq.buyer.name} 
                                        width={20} 
                                        height={20}
                                    />}
                                </div>
                                <span>{response.rfq.buyer.name}</span>
                            </div>
                        </div>
                        <Title as='h3' size='md'>
                            {response.rfq.title}
                        </Title>
                    </div>
                    <div className={cls.categories}>
                        {response.rfq.categories.map((cat)=>(
                            <span key={cat.id}>{cat.name}</span>
                        ))}
                    </div>
                </div>
                <div className={cls.itemObjectInfo}>
                    <ul className={cls.objectInfoList}>
                        <li>
                            <span>Даты приема</span>
                            <span>до {formatUniversalDate(response.rfq.responses_until)}</span>
                        </li>
                        <li>
                            <span>Регион</span>
                            <span>{response.rfq.buyer.city}</span>
                        </li>
                        <li>
                            <span>Регион</span>
                            <span>{response.rfq.object.display_name}</span>
                        </li>
                    </ul>
                </div>
                <div className={cls.itemSummary}>
                    <StatusBadge status={response.status}/>
                    <ul className={cls.summaryList}>
                        <li>
                            <span>Стоимость</span>
                            <span className={cls.cost}>
                                {formatNumber(response.total)} ₸
                            </span>
                        </li>
                        <li>
                            <span>Позиции</span>
                            <span >
                                {response.rfq_items_count}/{response.items_count}
                            </span>
                        </li>
                        <li>
                            <span>Откликнулся</span>
                            <span >
                                {response.author.short_name}
                            </span>
                        </li>
                        <li>
                            <span>Дата</span>
                            <span >
                                {formatDateTime(response.submitted_at)}
                            </span>
                        </li>
                    </ul>
                </div>
            </div>
            <div className={cls.itemButtons}>
                <button>
                    <FavoriteIcon />
                </button>
                <button>
                    <CommentIcon />
                </button>
                <button>
                    <EditIcon />
                </button>
            </div>
        </li>
    )
}