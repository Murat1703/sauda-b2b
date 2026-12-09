import Title from '@/components/shared/ui/Title'
import cls from './ApprovalDealInfo.module.css'
import type { DealItem } from '@/components/modules/types/deals.types'
import { ChevronDropDownIcon, FavoriteIcon, MessageIcon, ShowMoreIcon, StarIcon } from '@/components/shared/ui/icons'
import Image from 'next/image'
import { formatDateTime } from '@/components/shared/lib/date/formatDateTime'
import StatusBadge from '@/components/shared/ui/StatusBadge'
import { formatNumber } from '@/components/shared/lib/counts/formatNumber'

type Props = {
    deal: DealItem
}
export default function ApprovalDealInfo({deal}:Props){
    console.log('DEAL:',deal)
    return(
        <div className={cls.approvalDealInfo}>
            <div className={cls.titleBlock}>
                <Title as='h4' size='md'>
                    О сделке
                </Title>
                <button>
                    <ChevronDropDownIcon/>
                </button>
            </div>

            <div className={cls.dealSupplier}>
                <div className={cls.supplierHeader}>
                    <span>Выбранный поставщик</span>
                </div>
                <div className={cls.supplierContent}>
                    <div className={cls.supplierInfo}>
                        <div className={cls.logo}>
                            {deal.supplier.logo_url!==null && 
                            <Image 
                                src={deal.supplier.logo_url}
                                alt={deal.supplier.name}
                                width={32}
                                height={32}
                            />}
                        </div>
                        <div className={cls.supplierTitleInfo}>
                            <span>{deal.supplier.name}</span>
                            <div className={cls.rating}>
                                <StarIcon />
                                <span>Ретинг</span>
                                <span>{deal.supplier.rating?? 'не указан'}</span>
                            </div>
                        </div>
                    </div>
                    <div className={cls.supplierActions}>
                        <button>
                            <FavoriteIcon />
                        </button>
                        <button>
                            <MessageIcon />
                        </button>
                        <button>
                            <ShowMoreIcon />
                        </button>
                    </div>
                </div>
                <div className={cls.dealDetailsWrapper}>
                    <div>
                        <div className={cls.dealDetais}>
                            <span>
                                Данные сделки
                            </span>
                            <ul className={cls.detailsList}>
                                <li>
                                    <span>ID сделки</span>
                                    <span>{deal.number}</span>
                                </li>
                                <li>
                                    <span>ID заявки</span>
                                    <span>{deal.rfq.number}</span>
                                </li>
                                <li>
                                    <span>Дата согласования</span>
                                    <span>{deal.approved_at ?? 'не согласована'}</span>
                                </li>
                                <li>
                                    <span>Город, регион</span>
                                    <span>{deal.city}</span>
                                </li>
                                <li>
                                    <span>Объект</span>
                                    <span>{deal.object.display_name}</span>
                                </li>
                                <li>
                                    <span>Уточнение</span>
                                    <span>{deal.object_note}</span>
                                </li>
                                <li>
                                    <span>Ответственный</span>
                                    <span>{deal.responsible.short_name}</span>
                                </li>
                            </ul>
                        </div>
                        <div className={cls.dealDetais}>
                            <span>
                                Согласование
                            </span>
                            <ul className={cls.dealApprovalList}>
                                {deal.approval.steps.map((step, index)=>(
                                <li key={index}>
                                    <div className={cls.icon}></div>
                                    <div className={cls.nameInfo}>
                                        <div>
                                            <span>{step.member.short_name}</span>
                                            <span>{formatDateTime(step.decided_at)}</span>
                                        </div>
                                        <span>{step.member.role_label}</span>
                                    </div>
                                </li>
                                ))}


                            </ul>
                        </div>
                    </div>
                    <div className={cls.dealDetais}>
                        <span>
                            Текущий статус
                        </span>
                        <ul className={cls.detailsList}>
                            <li>
                                <span>Статус заявки</span>
                                <StatusBadge status={deal.status}/>
                            </li>
                            <li>
                                <span>Поставки</span>
                                <span>{deal.deliveries.total}</span>
                            </li>
                            <li>
                                <span>Оплаты</span>
                                <span>{deal.payments.total}</span>
                            </li>
                            <li>
                                <span>Сумма сделки</span>
                                <span>{formatNumber(deal.amount)} ₸</span>
                            </li>
                            <li>
                                <span>Бюджет</span>
                                <span>{formatNumber(deal.budget)} ₸</span>
                            </li>
                            <li>
                                <span>Отклонение от бюджета</span>
                                <span>{deal.budget_deviation_percent}%</span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className={cls.categories}>
                    <span>Категории</span>
                    <div>
                        {deal.categories.map((cat, index)=>(
                            <span key={index}>{cat.name}</span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}