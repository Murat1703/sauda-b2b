import type{ RfqsItem } from '@/components/modules/types/rfqs.types'
import cls from './RfqsDrawerInfo.module.css'
import RfqsDrawerItem from '../RfqsDrawerItem'
import Title from '@/components/shared/ui/Title'
import { ChevronDropDownIcon } from '@/components/shared/ui/icons'
import RfqsDrawerDetails from './RfqsDrawerDetails'
import { formatDateTime } from '@/components/shared/lib/date/formatDateTime'
import StatusBadge from '@/components/shared/ui/StatusBadge'
import { formatRelativeDate } from '@/components/shared/lib/date/formatRelativeDate'
import { formatNumber } from '@/components/shared/lib/counts/formatNumber'
import { useState } from 'react'

type Props = { 
    rfq: RfqsItem
}

export default function RfqsDrawerInfo({rfq}:Props){

    const [showInfo, setShowInfo] = useState(false);
    const [showDetails, setShowDetails] = useState(false)

    return(
        <>
        <RfqsDrawerItem>
            <div className={cls.titleBlock} onClick={()=>setShowInfo(!showInfo)}>
                <Title as="h4" size='md'>
                    О заявке
                </Title>
                <button style={{
                    rotate: showInfo? '180deg': '0deg'
                }}>
                    <ChevronDropDownIcon/>
                </button>
            </div>
            {showInfo && 
            <div className={cls.content}>
                <div className={cls.details}>
                    <div className={cls.left}>
                        <RfqsDrawerDetails>
                            <div>
                                <span>Данные заявки</span>
                            </div>
                            <ul className={cls.list}>
                                <li>
                                    <span>ID заявки</span>
                                    <span>{rfq.number}</span>
                                </li>
                                <li>
                                    <span>Дата публикации</span>
                                    <span>{formatDateTime(rfq.created_at)}</span>
                                </li>
                                <li>
                                    <span>Город, регион</span>
                                    <span>{rfq.city}</span>
                                </li>
                                <li>
                                    <span>Объект</span>
                                    <span>{rfq.object?.display_name}</span>
                                </li>
                                <li>
                                    <span>Уточнение</span>
                                    <span>{rfq.object?.address}</span>
                                </li>
                                <li>
                                    <span>Заявку создал</span>
                                    <span>{rfq.creator.short_name}({rfq.creator.role_label})</span>
                                </li>
                                <li>
                                    <span>Ответсвтенный</span>
                                    <span>{rfq.responsible.short_name}({rfq.creator.role_label})</span>
                                </li>
                            </ul>
                        </RfqsDrawerDetails>  
                        {rfq.approval !== null &&
                        <RfqsDrawerDetails>
                            <div>
                                <span>Согласование</span>
                            </div>
                            <ul className={cls.list}>
                                {rfq.approval.steps?.map((step, index)=>(
                                <li key={index} className={cls.stepItem}>
                                    <div className={cls.iconWrapper}></div>
                                    <div className={cls.stepName}>
                                        <div className={cls.stepMemberInfo}>
                                            <span>{step.member.short_name}</span>
                                            <span>{step.decided_at}</span>
                                        </div>
                                        <span>
                                            {step.member.role_label}
                                        </span>
                                    </div>
                                </li>
                                ))}

                            </ul>
                        </RfqsDrawerDetails>     
                        }               
                    </div>
                    <div className={cls.right}>
                        <RfqsDrawerDetails>
                            <div>
                                <span>Текущий статус</span>
                            </div>
                            <ul className={cls.list}>
                                <li>
                                    <span>Статус</span>
                                    <StatusBadge status={rfq.status} className={cls.status}/>
                                </li>
                                <li>
                                    <span>Отклики</span>
                                    <span>{rfq.stats.responses_count}</span>
                                </li>
                                <li>
                                    <span>Просмотры</span>
                                    <span>{rfq.stats.views_count}</span>
                                </li>
                                <li>
                                    <span>Даты приема откликов</span>
                                    <span>{formatRelativeDate(rfq.published_at)}-{formatRelativeDate(rfq.responses_until)}</span>
                                </li>
                                <li>
                                    <span>Датa подведения итогов</span>
                                    <span>{formatDateTime(rfq.results_at)}</span>
                                </li>
                                {rfq.budget !== null && 
                                <li>
                                    <span>Бюджет</span>
                                    <span>{formatNumber(rfq.budget)}₸</span>
                                </li>}
                            </ul>
                        </RfqsDrawerDetails>
                    </div>
                </div>
                <div className={cls.categories}>
                    <RfqsDrawerDetails>
                        <div>
                            <span>Категории</span>
                        </div>
                        <div className={cls.categoriesList}>
                        {rfq.categories.map((cat, index)=>(
                            <span key={index}>{cat.name}</span>
                        ))}
                        </div>
                    </RfqsDrawerDetails>
                </div>
            </div>}
        </RfqsDrawerItem>
        <RfqsDrawerItem>
            <div className={cls.titleBlock} onClick={()=>setShowDetails(!showDetails)}>
                <Title as="h4" size='md'>
                    Предмет закупки
                </Title>
                <button style={{
                    rotate: showDetails? '180deg': '0deg'
                }}>
                    <ChevronDropDownIcon/>
                </button>
            </div>
            {showDetails && 
            <table className={cls.infoTable}>
                <thead>
                    <tr>
                        <th>№</th>
                        <th>Наименование</th>
                        <th>Бренд</th>
                        <th>Модель/Артикул</th>
                        <th>Кол-во</th>
                        <th>Ед.</th>
                    </tr>
                </thead>
                <tbody>
                    {rfq.items?.map((item, index)=>(
                        <tr key={item.id}>
                            <td>{index + 1}</td>
                            <td>{item.name}</td>
                            <td>{item.brand}</td>
                            <td>{item.model}</td>
                            <td>{item.quantity}</td>
                            <td>{item.unit.name}</td>
                        </tr>
                    ))}
                </tbody>
            </table>}
        </RfqsDrawerItem>
        </>
    )
}
