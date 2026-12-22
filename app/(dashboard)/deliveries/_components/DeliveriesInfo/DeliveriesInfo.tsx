import Title from '@/components/shared/ui/Title'
import cls from './DeliveriesInfo.module.css'
import { ChevronDropDownIcon, FavoriteIcon, ShowMoreIcon, StarIcon } from '@/components/shared/ui/icons'
import { DeliveryItem } from '@/components/modules/types/deliveries.types'
import Image from 'next/image'
import StatusBadge from '@/components/shared/ui/StatusBadge'
import { formatUniversalDate } from '@/components/shared/lib/date/formatUniversalDate'

type Props = {
    data: DeliveryItem
}
export default function DeliveriesInfo({data}:Props){
    return(
        <div className={cls.item}>
            <div className={cls.infoTitle}>
                <Title as='h4' size='md'>
                    Данные по поставке
                </Title>
                <button>
                    <ChevronDropDownIcon/>
                </button>
            </div>
            <div className={cls.supplier}>
                <div>
                    <span>Поставщик</span>
                </div>
                <div className={cls.supplierInfoRow}>
                    <div className={cls.left}>
                        <div className={cls.img}>
                            <Image src={data.counterparty.logo_url ?? `https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLViwyjd6O4uNLyxx0Ss9rL4eUnymhevVfzIghON7HR7rk-YOvKubNEv0&s=10`} width={32} height={32} alt={`${data.counterparty.name}`}/>
                        </div>
                        <div className={cls.supplierInfo}>
                            <span>{data.counterparty.name}</span>
                            <div className={cls.rating}>
                                <StarIcon />
                                <span>Рейтинг</span>
                                <span>{data.counterparty.rating}</span>
                            </div>
                        </div>
                    </div>
                    <div className={cls.right}>
                        <button>
                            <FavoriteIcon />
                        </button>
                        <button>
                            <ShowMoreIcon />
                        </button>
                    </div>
                </div>
            </div>
            <div className={cls.info}>
                <div className={cls.infoList}>
                    <span>Данные поставки</span>
                    <ul className={cls.list}>
                        <li>
                            <span>ID поставки</span>
                            <span>{data.number}</span>
                        </li>
                        <li>
                            <span>ID сделки</span>
                            <span>{data.deal.number}</span>
                        </li>
                        <li>
                            <span>ID заявки</span>
                            <span>{data.rfq.number}</span>
                        </li>
                        <li>
                            <span>Город, регион</span>
                            <span>{data.counterparty.city}</span>
                        </li>
                        <li>
                            <span>Объект</span>
                            <span>{data.object.display_name}</span>
                        </li>
                        <li>
                            <span>Уточнение</span>
                            <span>{data.object_note}</span>
                        </li>
                        <li>
                            <span>Ответственный</span>
                            <span>{data.responsible.short_name}({data.responsible.role_label})</span>
                        </li>
                    </ul>
                </div>
                <div>
                    {data.status.value=='planned' && 
                    <div className={cls.infoList}>
                        <span>Текущий статус</span>
                        <ul className={cls.list}>
                            <li>
                                <span>Статус</span>
                                <StatusBadge status={data.status}/>
                            </li>
                            <li>
                                <span>Поставка от</span>
                                <span>{data.type.label}</span>
                            </li>
                            <li>
                                <span>План. дата и время</span>
                                <span>{formatUniversalDate(data.planned_date)}</span>
                            </li>
                            <li>
                                <span>Приемку осуществит</span>
                                <span>{data.receiver.short_name}({data.receiver.role_label})</span>
                            </li>
                        </ul>
                    </div>
                    }
                    {data.status.value=='confirmed' && 
                    <>
                    <div className={cls.infoList}>
                        <span>Текущий статус</span>
                        <ul className={cls.list}>
                            <li>
                                <span>Статус</span>
                                <StatusBadge status={data.status}/>
                            </li>
                            <li>
                                <span>Поставка от</span>
                                <span>{data.type.label}</span>
                            </li>
                            <li>
                                <span>План. дата и время</span>
                                <span>{formatUniversalDate(data.planned_date)}</span>
                            </li>
                            <li>
                                <span>Факт. дата и время</span>
                                <span>{data.confirmed_at? formatUniversalDate(data.confirmed_at) : ''}</span>
                            </li>
                            <li>
                                <span>Приемку осуществил</span>
                                <span>{data.receiver.short_name}({data.receiver.role_label})</span>
                            </li>
                        </ul>
                    </div>
                    <div className={cls.infoList}>
                        <span>Оценка</span>
                        <ul className={cls.list}>
                            <li>
                                <span>Общая оценка</span>
                                <span>{data.counterparty.rating}</span>
                            </li>
                            <li className={cls.comment}>
                                {data.rating && data.rating > 4 ? <span>Что понравилось?</span>: <span>Что разочаровало?</span>}
                                <span>{data.rating_comment? data.rating_comment : "Комментариев пока нет"}</span>
                            </li>
                        </ul>
                    </div>
                    </>
                    }
                </div>
            </div>
        </div>
    )
}