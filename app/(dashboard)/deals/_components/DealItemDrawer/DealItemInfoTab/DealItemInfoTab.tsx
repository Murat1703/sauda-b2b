import type{ DealItem } from '@/components/modules/types/deals.types'
import cls from './DealItemInfoTab.module.css'
import Title from '@/components/shared/ui/Title'
import { CheckIcon, ChevronDropDownIcon, CommentIcon, DeliveriesIcon, DeliveryIcon, DownloadIcon, FavoriteIcon, PaymentIcon, ShowMoreIcon, StarIcon, ViewIcon } from '@/components/shared/ui/icons'
import Image from 'next/image'
import StatusBadge from '@/components/shared/ui/StatusBadge'
import { formatNumber } from '@/components/shared/lib/counts/formatNumber'
import { formatDateTime } from '@/components/shared/lib/date/formatDateTime'
import { format } from 'path'
import Link from 'next/link'

type Props = {
    deal: DealItem
}

export default function DealItemInfoTab({deal}:Props){
    return(
        <div className={cls.dealDrawerInfoTab}>
            <div className={cls.dealDrawerInfoItem}>
                <div className={cls.titleBlock}>
                    <Title as='h3' size='md'>
                        О сделке
                    </Title>
                    <button>
                        <ChevronDropDownIcon />
                    </button>
                </div>
                <div className={cls.tableInfo}>
                    <div className={cls.tableHeader}>
                        <span>Выбранный поставщик</span>
                    </div>
                    <div className={cls.supplierInfo}>
                        <div className={cls.supplierInfoTitle}>
                            <div className={cls.logo}>
                                {deal.supplier.logo_url!==null && 
                                    <Image 
                                        src={deal.supplier.logo_url}
                                        width={32}
                                        height={32}
                                        alt={deal.supplier.name}
                                    />
                                }
                            </div>
                            <div className={cls.supplierTitle}>
                                <span>{deal.supplier.name}</span>
                                <div>
                                    <StarIcon />
                                    <span>Рейтинг</span>
                                    <span>{deal.supplier.rating}</span>
                                </div>
                            </div>
                        </div>
                        <div className={cls.supplierInfoActions}>
                            <button>
                                <FavoriteIcon />
                            </button>
                            <button>
                                <CommentIcon />
                            </button>
                            <button>
                                <ShowMoreIcon />
                            </button>
                        </div>
                    </div>
                </div>
                <div className={cls.dealsDetails}>
                    <div>
                        <div className={cls.tableInfo}>
                            <div className={cls.tableHeader}>
                                <span>Данные сделки</span>
                            </div>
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
                                    <span>{formatDateTime(deal.approved_at)}</span>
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
                        <div className={cls.tableInfo}>
                            <div className={cls.tableHeader}>
                                <span>Согласование сделки</span>
                            </div>
                            <ul className={cls.approvalList}>
                                {deal.approval.steps.map((item, index)=>(
                                    <li key={index}>
                                        <div className={`${cls.icon} ${item.status == 'approved'? cls.successStatus: cls.errorStatus}`}>
                                            <CheckIcon />
                                        </div>
                                        <div className={cls.approvalInfo}>
                                            <div>
                                                <span>{item.member.short_name}</span>
                                                <span>{formatDateTime(item.decided_at)}</span>
                                            </div>
                                            <span>{item.member.role_label}</span>
                                        </div>
                                    </li>
                                ))}

                            </ul>
                        </div>
                    </div>
                    <div className={cls.tableInfo}>
                        <div className={cls.tableHeader}>
                            <span>Текущий статус</span>
                        </div>
                        <ul className={cls.detailsList}>
                            <li>
                                <span>ID заявки</span>
                                <span>{deal.rfq.number}</span>
                            </li>
                            <li>
                                <span>Статус заявки</span>
                                <StatusBadge status={deal.status}/>
                            </li>
                            <li>
                                <span>Поставки</span>
                                <span>{deal.deliveries.done} / {deal.deliveries.total}</span>
                            </li>
                            <li>
                                <span>Оплаты</span>
                                <span>{deal.payments.done} / {deal.payments.total}</span>
                            </li>
                            <li>
                                <span>Сумма сделки</span>
                                <span>{formatNumber(deal.items_amount)} ₸</span>
                            </li>
                            <li>
                                <span>Бюджет</span>
                                <span>{formatNumber(deal.budget)} ₸</span>
                            </li>
                            <li>
                                <span>Отклонение от бюджета</span>
                                <span className={deal.budget_deviation_percent? cls.plus: cls.minus}>`{deal.budget_deviation_percent > 0? '+':'-'}`{deal.budget_deviation_percent }%</span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className={cls.dealsCategories}>
                    <div className={cls.tableInfo}>
                        <div className={cls.tableHeader}>
                            <span>Категори</span>
                        </div>
                        <ul className={cls.categoriesList}>
                            {deal.categories.map((cat, index)=>(
                                <li key={index}>
                                    <span>{cat.name}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
            <div className={cls.dealDrawerInfoItem}>
                <div className={cls.titleBlock}>
                    <Title as='h3' size='md'>
                        Предмет закупки
                    </Title>
                    <button>
                        <ChevronDropDownIcon />
                    </button>
                </div>
                <table className={cls.table}>
                    <thead>
                        <tr>
                            <th>№</th>
                            <th>наименование</th>
                            <th>кол-во</th>
                            <th>ЕД.</th>
                            <th>Цена за ед.</th>
                            <th>сумма</th>
                        </tr>
                    </thead>
                    <tbody>
                        {deal.items.map((deal_item, index)=>(
                            <tr key={index}>
                                <td>
                                    {index+1}
                                </td>
                                <td>
                                    <div className={cls.deal_itemTitle}>
                                        <span>{deal_item.name}</span>
                                        <span>{deal_item.model}</span>
                                    </div>
                                </td>
                                <td>
                                    {deal_item.quantity}
                                </td>
                                <td>
                                    {deal_item.unit.name}
                                </td>
                                <td>
                                    {formatNumber(deal_item.price)}₸
                                </td>
                                <td>
                                    {formatNumber(deal_item.sum)} ₸
                                </td>
                            </tr>
                        ))}
                    </tbody>
                    <tfoot>
                        <tr>
                            <td colSpan={5}>Итого</td>
                            <td >{formatNumber(deal.items_amount)} ₸</td>
                        </tr>
                        <tr>
                            <td colSpan={5}>С доставкой</td>
                            <td >{formatNumber(deal.amount)} ₸</td>
                        </tr>
                    </tfoot>
                </table>
            </div>
            <div className={cls.dealDrawerInfoItem}>
                <div className={cls.titleBlock}>
                    <Title as='h3' size='md'>
                        Условия доставки и оплаты
                    </Title>
                    <button>
                        <ChevronDropDownIcon />
                    </button>
                </div>
                <div className={cls.deliveries}>
                    <div className={cls.deliveryItems}>
                        <DeliveriesIcon />
                        <ul className={cls.deliveriesList}>
                            <li>
                                <span>Срок поставки</span>
                            </li>
                            {deal.delivery_groups.map((item, index)=>(
                                <li key={index}>
                                    <span>№ товаров ({item.positions})</span>
                                    <span>{formatDateTime(item.delivery_date)}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <div className={cls.deliveryItemInfo}>
                            <DeliveryIcon />
                            <div>
                                <span>Условия доставки</span>
                                <span>
                                    {deal.delivery_mode == 'delivery' && 'От поставщика, '} 
                                    {formatNumber(deal.delivery_cost)}₸
                                </span>
                            </div>
                        </div>
                        <div className={cls.deliveryItemInfo}>
                            <PaymentIcon />
                            <div>
                                <span>Условия оплаты:</span>
                                <span>
                                    {deal.payment_term?.name}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className={cls.dealDrawerInfoItem}>
                <div className={cls.titleBlock}>
                    <Title as='h3' size='md'>
                        Комментарий
                    </Title>
                    <button>
                        <ChevronDropDownIcon />
                    </button>
                </div>
                <div className={cls.commentBlock}>
                    <span>{deal.supplier_comment}</span>
                </div>
            </div>
            <div className={cls.dealDrawerInfoItem}>
                <div className={cls.titleBlock}>
                    <Title as='h3' size='md'>
                        Техническая документация и вложения (от закупщика)
                    </Title>
                    <button>
                        <ChevronDropDownIcon />
                    </button>
                </div>
                <ul className={cls.linksList}>
                    {deal.buyer_attachments.map((item, index)=>(
                        <li key={index}>
                            <span>{item.name}</span>
                            <div className={cls.linkBtns}>
                                <Link href={item.url} target='__blank'>
                                    <ViewIcon />
                                </Link>
                                <Link href={item.url} target='__blank'>
                                    <DownloadIcon />
                                </Link>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
            <div className={cls.dealDrawerInfoItem}>
                <div className={cls.titleBlock}>
                    <Title as='h3' size='md'>
                        Вложения (от поставщика)
                    </Title>
                    <button>
                        <ChevronDropDownIcon />
                    </button>
                </div>
                <ul className={cls.linksList}>
                    {deal.supplier_attachments.length == 0 && <span>Вложений нету</span>}
                    {deal.supplier_attachments.map((item, index)=>(
                        <li key={index}>
                            <span>{item.name}</span>
                            <div className={cls.linkBtns}>
                                <Link href={item.url} target='__blank'>
                                    <ViewIcon />
                                </Link>
                                <Link href={item.url} target='__blank'>
                                    <DownloadIcon />
                                </Link>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}