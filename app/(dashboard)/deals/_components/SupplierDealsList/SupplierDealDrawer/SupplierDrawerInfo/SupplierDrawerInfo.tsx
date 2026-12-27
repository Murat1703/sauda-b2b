import { useSupplierDealItem } from '@/components/modules/hooks/useDeals';
import cls from './SupplierDrawerInfo.module.css'
import { DealItem, DealListItem } from '@/components/modules/types/deals.types';
import Link from 'next/link';
import Title from '@/components/shared/ui/Title';
import { ChevronDropDownIcon, ClockIcon, CopyIcon, DeliveriesIcon, DownloadIcon, InfoIcon, MessageIcon, PaymentIcon, PhoneIcon, SendIcon, ViewIcon } from '@/components/shared/ui/icons';
import { formatDateTime } from '@/components/shared/lib/date/formatDateTime';
import { formatUniversalDate } from '@/components/shared/lib/date/formatUniversalDate';
import { formatNumber } from '@/components/shared/lib/counts/formatNumber';
import StatusBadge from '@/components/shared/ui/StatusBadge';
import Image from 'next/image';


type Props = {
    deal:DealListItem,
}
export default function SupplierDrawerInfo({deal}:Props){
    return(
        <div className={cls.infoItems}>
            <div className={cls.infoItem}>
                <div className={cls.title}>
                    <Title as='h3' size='md'>О cделке</Title>
                    <button><ChevronDropDownIcon /></button>
                </div>
                <div className={cls.details}>
                    <div>
                        <div className={cls.detailsItemWrapper}>
                            <span>Данные сделки</span>
                            <ul>
                                <li>
                                    <span>ID сделки</span>
                                    <span>{deal.number}</span>
                                </li>
                                <li>
                                    <span>ID заявкия</span>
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
                                    <span>Закупщик</span>
                                    <span>{deal.buyer.name}</span>
                                </li>
                                <li>
                                    <span>Объект</span>
                                    <span>{deal.object.display_name}</span>
                                </li>
                                <li>
                                    <span>Адрес объекта</span>
                                    <span>{deal.object.address}</span>
                                </li>
                                <li>
                                    <span>Уточнение</span>
                                    <span>{deal.object_note}</span>
                                </li>
                                <li>
                                    <span>Ответственный сделки</span>
                                    <span>{deal.responsible.short_name}</span>
                                </li>
                                <Link href={`tel:${deal.responsible.phone}`} target='_blank'>
                                    <PhoneIcon />
                                    <span>Контакты закупщика</span>
                                </Link>
                            </ul>
                        </div>
                    </div>
                    <div>
                        <div className={cls.detailsItemWrapper}>
                            <span>Текущий статус</span>
                            <ul>
                                <li>
                                    <span>Статус</span>
                                    <StatusBadge status={deal.status}/>
                                </li>
                                <li>
                                    <span>Поставки</span>
                                    <span>{deal.deliveries.done}/{deal.deliveries.total} </span>
                                </li>
                                <li>
                                    <span>Оплаты</span>
                                    <span>{deal.payments.done}/{deal.payments.total} </span>
                                </li>
                                <li>
                                    <span>Срок поставки</span>
                                    <span>до {formatUniversalDate(deal.delivery_until)}</span>
                                </li>
                                <li>
                                    <span>Сумма сделки</span>
                                    <span>{formatNumber(deal.items_amount)} ₸</span>
                                </li>
                                <li>
                                    <span>Оплачено</span>
                                    <span>{formatNumber(deal.paid_amount)} ₸</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={cls.detailsItemWrapper}>
                    <span>Категории</span>
                    <div>
                        {deal.categories && 
                            deal.categories.map((cat)=>(
                                <span key={cat.id}>
                                    {cat.name}
                                </span>
                            ))
                        }
                    </div>
                </div>

            </div>
            <div className={cls.infoItem}>
                <div className={cls.title}>
                    <Title as='h3' size='md'>
                        Предмет закупки
                    </Title>
                    <button>
                        <ChevronDropDownIcon/>
                    </button>
                </div>
                <table className={cls.table}>
                    <thead>
                        <tr>
                            <th>№</th>
                            <th>Наименование</th>
                            <th>Кол-во</th>
                            <th>Ед.</th>
                            <th>Цена за ед.</th>
                            <th>Сумма</th>
                        </tr>
                    </thead>
                    <tbody>
                        {deal.items.map((item, index)=>(
                            <tr key={item.id}>
                                <td>{index + 1}</td>
                                <td>
                                    <div className={cls.itemName}>
                                        <span>{item.name}</span>
                                        {item.analog_name &&<> <span className={cls.analog}>Аналог</span><span>{item.analog_name}</span></>}
                                        {!item.analog_name && 
                                        <span>{item.model}</span>}
                                    </div>
                                </td>
                                <td>
                                    <span className={item.requested_quantity > item.quantity ? cls.less : ''}>{item.quantity}</span>
                                </td>
                                <td>{item.unit.name}</td>
                                <td>{formatNumber(item.price)} ₸</td>
                                <td>{formatNumber(item.sum)} ₸</td>
                            </tr>
                            
                        ))}

                    </tbody>
                    <tfoot>
                        <tr>
                            <td colSpan={4}></td>
                            <td>Итого</td>
                            <td>{formatNumber(deal.items_amount)} ₸</td>
                        </tr>
                        <tr>
                            <td colSpan={4}></td>
                            <td>С доставкой</td>
                            <td>{formatNumber(deal.amount)} ₸</td>
                        </tr>
                    </tfoot>
                </table>
            </div>
            <div className={cls.infoItem}>
                <div className={cls.title}>
                    <Title as='h3' size='md'>
                       Условия доставки и оплаты 
                    </Title>
                    <button>
                        <ChevronDropDownIcon/>
                    </button>
                </div>
                <div className={cls.deliveryInfo}>
                    <div>
                        <ClockIcon />
                        <div className={cls.deliveryItems}>
                            <span>Срок поставки:</span>
                            <ul>
                                {deal.delivery_groups.map((item, index)=>(
                                <li key={index}>
                                    <div>№ товаров ({item.positions.map((position, index)=>(
                                        <span key={index}>{position}</span>
                                    ))})</div>
                                    <span>{formatUniversalDate(item.delivery_date)}</span>
                                </li> ))}

                            </ul>
                        </div>
                    </div>
                    <div>
                        <div className={cls.deliveryInfoDetails}>
                            <DeliveriesIcon />
                            <div>
                                <span>Условия доставки:</span>
                                <span>{deal.delivery_mode == 'delivery' ? 'От поставщика':''}, {deal.delivery_cost}  ₸</span>
                            </div>
                        </div>
                        <div className={cls.deliveryInfoDetails}>
                            <PaymentIcon />
                            <div>
                                <span>Условия оплаты:</span>
                                <span>{deal.payment_term.name}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className={cls.infoItem}>
                <div className={cls.title}>
                    <Title as='h3' size='md'>
                        Комментарий
                    </Title>
                    <button>
                        <ChevronDropDownIcon />
                    </button>
                </div>
                <p>{deal.supplier_comment ?? 'Комментариев пока нету'}</p>
            </div>
            <div className={cls.infoItem}>
                <div className={cls.title}>
                    <Title as='h3' size='md'>
                        Техническая документация и вложения (от закупщика)
                    </Title>
                    <button>
                        <ChevronDropDownIcon />
                    </button>
                </div>
                <ul className={cls.attachments}>
                    {deal.buyer_attachments && 
                    deal.buyer_attachments.map((item)=>(
                        <li key={item.id}>
                            <span>{item.name}</span>
                            <div className={cls.action}>
                                <Link href={item.url} target='_blank'>
                                    <ViewIcon />
                                </Link>
                                <Link href={item.url} target='_blank'>
                                    <DownloadIcon />
                                </Link>
                            </div>
                        </li>
                    ))}
                    {deal.buyer_attachments.length==0 && <li>Вложений закупщика нету</li>}
                </ul>
            </div>
            <div className={cls.infoItem}>
                <div className={cls.title}>
                    <Title as='h3' size='md'>
                        Вложения (от поставщика)
                    </Title>
                    <button>
                        <ChevronDropDownIcon />
                    </button>
                </div>
                <ul className={cls.attachments}>
                    {deal.supplier_attachments && 
                    deal.supplier_attachments.map((item)=>(
                        <li key={item.id}>
                            <span>{item.name}</span>
                            <div className={cls.action}>
                                <Link href={item.url} target='_blank'>
                                    <ViewIcon />
                                </Link>
                                <Link href={item.url} target='_blank'>
                                    <DownloadIcon />
                                </Link>
                            </div>
                        </li>
                    ))}
                    {deal.supplier_attachments.length==0 && <li>Вложений поставщика нету</li>}
                </ul>
            </div>
            <div className={cls.infoItem}>
                <div className={cls.title}>
                    <Title as='h3' size='md'>
                        Контакты закупщика
                    </Title>
                    <button>
                        <ChevronDropDownIcon />
                    </button>
                </div>
                <div className={cls.buyerInfo}>
                    <div>
                        <div className={cls.buyerInfoName}>
                            <div className={cls.buyerLogo}>
                                {deal.buyer_contacts.company.logo_url!==null && 
                                    <Image src={deal.buyer_contacts.company.logo_url} width={32} height={32} alt={deal.buyer_contacts.company.name}/>
                                }
                            </div>
                            <span>{deal.buyer_contacts.company.name}</span>
                        </div>
                        <div className={cls.buyerInfoActions}>
                            <button>
                                <MessageIcon />
                            </button>
                            <button>
                                <InfoIcon />
                            </button>
                        </div>
                    </div>
                    <div>
                        <div className={cls.buyerContacts}>
                            <span>Контакты</span>
                            <ul>
                                <li>
                                    <span>БИН</span>
                                    <div className={cls.infoCopy}>
                                        <span>{deal.buyer_contacts.company.bin}</span>
                                        <CopyIcon/>
                                    </div>
                                </li>
                                <li>
                                    <span>Телефон</span>
                                    <div className={cls.infoCopy}>
                                        <span>{deal.buyer_contacts.company.phone}</span>
                                        <CopyIcon/>
                                    </div>
                                </li>
                                <li>
                                    <span>Email</span>
                                    <div className={cls.infoCopy}>
                                        <span>{deal.buyer_contacts.company.email ?? 'Не указан'}</span>
                                        <SendIcon/>
                                    </div>
                                </li>
                                <li>
                                    <span>Адрес офиса</span>
                                    <div className={cls.addressInfo}>
                                        <span>{deal.buyer_contacts.company.address}</span>
                                        {deal.buyer_contacts.company.map_url && <Link href={deal.buyer_contacts.company.map_url}>
                                        Смотреть в 2GIS</Link>}
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className={cls.responsibleContacts}>
                            <span>Ответственное лицо</span>
                            <div className={cls.responsibleContactsContent}>
                                <div className={cls.responsiblePerson}>
                                    <span>{deal.buyer_contacts.responsible.full_name}</span>
                                    <span>{deal.buyer_contacts.responsible.role_label}</span>
                                </div>
                                <ul>
                                    <li>
                                        <span>Телефон</span>
                                        <div className={cls.infoCopy}>
                                            <span>{deal.buyer_contacts.responsible.phone}</span>
                                            <CopyIcon/>
                                        </div>
                                    </li>
                                    <li>
                                        <span>WhatsApp</span>
                                        <div className={cls.infoCopy}>
                                            <span>{deal.buyer_contacts.responsible.whatsapp}</span>
                                            <CopyIcon/>
                                        </div>
                                    </li>
                                    <li>
                                        <span>Email</span>
                                        <div className={cls.infoCopy}>
                                            <span>{deal.buyer_contacts.responsible.email ?? 'Не указан'}</span>
                                            <SendIcon/>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}