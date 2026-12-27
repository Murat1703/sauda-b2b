import { useSupplierDealItemDelivery } from "@/components/modules/hooks/useDeals";
import cls from './SupplierDrawerDeliveries.module.css'
import { ChevronRightIcon, CopyIcon, DeliveriesIcon } from "@/components/shared/ui/icons";
import { formatUniversalDate } from "@/components/shared/lib/date/formatUniversalDate";
import StatusBadge from "@/components/shared/ui/StatusBadge";
import { useState } from "react";
import Title from "@/components/shared/ui/Title";


type Props = {
    id:number
}
export default function SupplierDrawerDeliveries({id}:Props){
    const {deliveryData} = useSupplierDealItemDelivery(id);
    const [showDetails, setShowDetails] = useState<number | null>(null)

    if (deliveryData.isLoading) return <span>Загрузка...</span>
    if (deliveryData.isError) return <span>{deliveryData.error.message}</span>
    if (!deliveryData.data) return

    console.log(deliveryData.data)

    return( 
        <ul className={cls.list}>
            {deliveryData.data.deliveries.map((delivery)=>(
                <li className={cls.item} key={delivery.id} onClick={()=>setShowDetails(delivery.id)}>
                    <div className={cls.itemRow}>
                        <div>
                            <DeliveriesIcon />
                            <div className={cls.deliveryTitle}>
                                <span>{delivery.number}</span>
                                <span>{delivery.type.label}</span>
                            </div>
                            <div className={cls.deliveryTime}>
                                <span>План. дата и время</span>
                                <span>{formatUniversalDate(delivery.planned_date)}</span>
                            </div>
                            <div className={cls.deliveryStatus}>
                                <StatusBadge status={delivery.status}/>
                            </div>
                        </div>
                        <button>
                            <ChevronRightIcon />
                        </button>
                    </div>
                    {showDetails==delivery.id && 
                    <div className={cls.detailsList}>
                        <div className={cls.detailsListItem}>
                            <Title as="h3" size="md">
                                Данные по поставке
                            </Title>
                            <ul>
                                <li>
                                    <span>ID заявки</span>
                                    <span>{delivery.number}</span>
                                </li>
                                <li>
                                    <span>Тип поставки</span>
                                    <span>{delivery.type.label}</span>
                                </li>
                                <li>
                                    <span>Планируемая дата и время</span>
                                    <span>{formatUniversalDate(delivery.planned_date)}, {delivery.time_from} -{delivery.time_to} </span>
                                </li>
                                <li>
                                    <span>Фактическое дата и время</span>
                                    <span>{delivery.actual_at?  formatUniversalDate(delivery.actual_at) : 'Доставка еще не потверждена'} </span>
                                </li>
                                <li>
                                    <span>Приемку осуществил</span>
                                    <span>{delivery.receiver.short_name}({delivery.receiver.role_label}) </span>
                                </li>
                                <li>
                                    <span>Комментарий</span>
                                    <span>{delivery.comment ?? 'Отсутствуют'} </span>
                                </li>
                            </ul>
                        </div>
                        <div className={cls.detailsListItem}>
                            <Title as="h3" size="md">
                                Предмет поставки
                            </Title>
                            <table className={cls.table}>
                                <thead>
                                    <tr>
                                        <th>
                                            №
                                        </th>
                                        <th>
                                            Наименование
                                        </th>
                                        <th>
                                            кол-во план
                                        </th>
                                        <th>
                                            ЕД.
                                        </th>
                                        <th>
                                            кол-во факт
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {delivery.items.map((item, index)=>(
                                        <tr key={index}>
                                            <td>
                                                {index+1}
                                            </td>
                                            <td>
                                                <div className={cls.tableNameWrapper}>
                                                    <span>
                                                        {item.name}
                                                    </span>
                                                    <span>
                                                        {item.model}
                                                    </span>
                                                </div>
                                            </td>
                                            <td>
                                                {item.quantity_planned}
                                            </td>
                                            <td>
                                                {item.unit.name}
                                            </td>
                                            <td>
                                                {item.quantity_actual}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className={`${cls.detailsListItem} ${cls.photos}`}>
                            <div className={cls.title}>
                                <Title as="h3" size="md">
                                    Фотоотчет
                                </Title>
                            </div>
                            <div className={cls.photosList}>
                                {delivery.photos.length == 0 && 'Фотграфий пока нет'}
                                {delivery.photos.length !== 0 && 
                                delivery.photos.map((photo, index)=>(
                                    <div key={index}>

                                    </div>
                                ))
                                }
                            </div>
                        </div>
                        <div className={cls.detailsListItem}>
                            <div className={cls.title}>
                                <Title as="h3" size="md">
                                    Контакты принимающего лица
                                </Title>
                            </div>
                            <ul>
                                <li>
                                    <span>Имя</span>
                                    <span>{delivery.receiver.short_name}</span>
                                </li>
                                <li>
                                    <span>Должность</span>
                                    <span>{delivery.receiver.role_label}</span>
                                </li>
                                <li>
                                    <span>Телефон</span>
                                    <div className={cls.copyItem}>
                                        <span>
                                            {delivery.receiver.phone}
                                        </span>
                                        <CopyIcon />
                                    </div>
                                </li>
                                <li>
                                    <span>Whatsapp</span>
                                    <div className={cls.copyItem}>
                                        <span>
                                            {delivery.receiver.whatsapp}
                                        </span>
                                        <CopyIcon />
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                    }
                </li>
            ))}
        </ul>
    )
}