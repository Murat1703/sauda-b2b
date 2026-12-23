import Title from '@/components/shared/ui/Title'
import cls from './DeliveriesItems.module.css'
import type { DeliveryItem } from '@/components/modules/types/deliveries.types'
import { ChevronDropDownIcon, DownloadIcon, ViewIcon } from '@/components/shared/ui/icons'
import Link from 'next/link'

type Props = {
    delivery: DeliveryItem
}

export default function DeliveriesItems({delivery}:Props){
    return(
        <div className={cls.itemsWrapper}>
            <div className={cls.tableWrapper}>
                <div className={cls.title}>
                    <Title as='h4' size='md'>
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
                            <th>Наименование</th>
                            <th>Кол-во план</th>
                            <th>Ед</th>
                            <th>Кол-во факт</th>
                        </tr>
                    </thead>
                    <tbody>
                        {delivery.items.length>0? delivery.items.map((item, index)=>
                            <tr key={item.id}>
                                <td>{index + 1}</td>
                                <td>
                                    <div className={cls.nameBlock}>
                                        <span>{item.name}</span>
                                        <span>{item.model}</span>
                                    </div>
                                </td>
                                <td>{item.quantity_planned}</td>
                                <td>{item.unit.name}</td>
                                <td>{item.quantity_actual ?? 'Не известно'}</td>
                            </tr>
                        )  : ''}
                    </tbody>
                </table>

            </div>
            <div className={cls.itemInner}>
                <div className={cls.title}>
                    <Title as='h3' size='md'>Фотоотчет</Title>
                    <button><ChevronDropDownIcon/></button>
                </div>
                {delivery.photos.length >0 ? 
                <div className={cls.photos}>
                    {delivery.photos.map((item, index)=>(
                        <div key={index}>

                        </div>
                    )) }
                </div>
                : <span>Фото не выгружены</span>
                }
            </div>
            <div className={cls.itemInner}>
                <div className={cls.title}>
                    <Title as='h3' size='md'>Комментарий</Title>
                    <button><ChevronDropDownIcon/></button>
                </div>
                {delivery.comment !== null ? 
                <div className={cls.comment}>
                    <p>{delivery.comment}</p>
                </div>
                : <span>Комментариев пока нету</span>
                }
            </div>
            <div className={cls.itemInner}>
                <div className={cls.title}>
                    <Title as='h3' size='md'>Документы</Title>
                    <button><ChevronDropDownIcon/></button>
                </div>
                {delivery.documents.length!==0 && 
                    <ul className={cls.documents}>
                        {delivery.documents.map((document)=>(
                            <li key={document.id}>
                                <span>{document.name}</span>
                                <div className={cls.buttons}>
                                    <Link href={`${document.url}`} target='_blank'>
                                        <ViewIcon />
                                    </Link>
                                    <Link href={`${document.url}`} target='_blank' download={true}>
                                        <DownloadIcon />
                                    </Link>
                                </div>
                            </li>
                        ))}
                    </ul>
                }
                {delivery.documents.length == 0 && <span>Документов нету</span>}
            </div>
        </div>
    )
}