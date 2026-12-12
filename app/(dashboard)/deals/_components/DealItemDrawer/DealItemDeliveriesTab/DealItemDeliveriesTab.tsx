import type { DealItem } from "@/components/modules/types/deals.types"
import { useDealDeliveries } from "@/components/modules/hooks/useDeals"
import cls from './DealItemDeliveriesTab.module.css'
import { ChevronDropDownIcon, ClockIcon } from "@/components/shared/ui/icons"
import { formatDateTime } from "@/components/shared/lib/date/formatDateTime"
import StatusBadge from "@/components/shared/ui/StatusBadge"
import Title from "@/components/shared/ui/Title"
import { useState } from "react"


type Props ={
    deal: DealItem
}
export default function DealItemDeliveriesTab({deal}:Props){

    const {dealItemDeliveriesTab} = useDealDeliveries(deal.id);

    const [showInformation, setShowInformation] = useState(0)

    const handleShowInfo = (id:number) => {
        setShowInformation(id)
    } 

    console.log(dealItemDeliveriesTab.data)

    return(
        <div className={cls.dealDeliveryTab}>
            {dealItemDeliveriesTab.data?.deliveries.length == 0 && <span>Нет данных о доставках</span>}
            {dealItemDeliveriesTab.data?.deliveries.map((deliveryItem, index)=>(
            <div className={cls.dealDeliveryTabItem} key={index}>
                <div className={cls.dealDeliveryTabHeader}>
                    <div>
                        <ClockIcon />
                        <div className={cls.dealDeliveryTitleBlock}>
                            <span>{deliveryItem.number}</span>
                            <span>{deliveryItem.type.label}</span>
                        </div>
                        <div className={cls.dealDeliveryDates}>
                            <span>План. дата и время</span>
                            <span>{formatDateTime(deliveryItem.planned_date)}</span>
                        </div>
                        <div>
                            <StatusBadge status={deliveryItem.status}/>
                        </div>
                    </div>
                    <button onClick={()=>handleShowInfo(deliveryItem.id)}>
                        <ChevronDropDownIcon />
                    </button>
                </div>
                {showInformation == deliveryItem.id && 
                <div className={cls.dealDeliveryTabContent}>
                    <div className={cls.dealDeliveryInfo}>
                        <Title as="h3" size="md">
                            Данные о поставке
                        </Title>
                        <ul className={cls.detailsList}>
                            <li>
                                <span>ID поставки</span>
                                <span>{deliveryItem.number}</span>
                            </li>
                            <li>
                                <span>Поставка от</span>
                                <span>{deliveryItem.type.label}</span>
                            </li>
                            <li>
                                <span>Планируемая дата и время</span>
                                <span>{formatDateTime(deliveryItem.planned_date)}</span>
                            </li>
                            <li>
                                <span> Фактическое дата и время</span>
                                <span>{deliveryItem.actual_at?formatDateTime(deliveryItem.actual_at): 'Не указано'}</span>
                            </li>
                            <li>
                                <span> Приемку осуществил</span>
                                <span>{deliveryItem.receiver.short_name}({deliveryItem.receiver.role_label})</span>
                            </li>
                            <li>
                                <span> Комментьарий</span>
                                <span>{deliveryItem.comment ?? 'Нету'}</span>
                            </li>
                        </ul>
                    </div>
                    <div className={cls.dealDeliveryInfo}>
                        <Title as="h3"
                        size='md'>Предмет поставки</Title>
                        <table className={cls.table}>
                            <thead>
                                <tr>
                                    <th>№</th>
                                    <th>Наименование</th>
                                    <th>Кол-во план</th>
                                    <th>Ед.</th>
                                    <th>Кол-во факт</th>
                                </tr>
                            </thead>
                            <tbody>
                                {deliveryItem.items.map((item, index)=>(
                                <tr key={index}>
                                    <td>{index+1}</td>
                                    <td>
                                        <div className={cls.itemTitleBlock}
                                        >
                                            <span>{item.name}</span>
                                            <span>{item.model}</span>
                                        </div>
                                    </td>
                                    <td>{item.quantity_planned}</td>
                                    <td>{item.unit.name}</td>
                                    <td>{item.quantity_actual}</td>
                                </tr>

                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className={cls.dealDeliveryPhotos}>
                        <Title as="h3" size="md">Фотоотчет</Title>
                        <div className={cls.dealsDeliveriesPhotosList}>
                            {deliveryItem.photos.length == 0 && <span>Фото не загружены</span>}
                            {deliveryItem.photos.length !== 0 && 
                                deliveryItem.photos.map((photo, photoIndex)=>(
                                    <div key={photoIndex}></div>
                                ))
                            }
                        </div>
                    </div>
                </div>}
            </div>

            ))}
        </div>
    )
}