import Drawer from "@/components/shared/ui/Drawer"
import cls from './SupplierRfqsDrawer.module.css'
import { ChevronDropDownIcon, ClockIcon, CloseIcon, CopyIcon, DeliveriesIcon, DownloadIcon, FavoriteFilledIcon, FavoriteIcon, MessageIcon, MoreIcon, PaymentIcon, SendIcon, ViewIcon } from "@/components/shared/ui/icons"
import { useRfqsItem, useSupplierAddFavoriteRfqsItem, useSupplierRfqsItem } from "@/components/modules/hooks/useRfqs"
import Title from "@/components/shared/ui/Title"
import Image from "next/image"
import NoteIcon from "@/components/shared/ui/icons/NotesIcon"
import { formatUniversalDate } from "@/components/shared/lib/date/formatUniversalDate"
import StatusBadge from "@/components/shared/ui/StatusBadge"
import Link from "next/link"
import { rfqsSupplierDrawerTabFilters, tabs } from "./supplierrfqs.drawer.tabs.config"
import { useQueryTab } from "@/components/modules/hooks/useQueryTab"
import Tabs from "@/components/shared/ui/Tabs"
import SupplierRfqsDrawerResponses from "../SupplierRfqsDrawerResponses"

type Props = {
    id: number, 
    onClose: ()=>void
}
export default function SupplierRfqsDrawer({id, onClose}:Props){

    const {rfqsItem} = useSupplierRfqsItem(id)
    const { activeTab, setActiveTab } = useQueryTab(
        'info',
        rfqsSupplierDrawerTabFilters,
    );

    const {addFavoriteRfqs} = useSupplierAddFavoriteRfqsItem();


    if (rfqsItem.isLoading) return <span>Загрузка...</span>
    if (rfqsItem.isError) return <span>{rfqsItem.error.message}</span>
    if (!rfqsItem.data) return

    const hasResponse = rfqsItem.data.rfq.responses.length > 0
    console.log('activeTab = ',activeTab)
    console.log('rfq = ',rfqsItem.data.rfq)

    const handleAddToFavorite = (id:number) => {
        addFavoriteRfqs.mutate(
            {id}, 
            {
                onSuccess: ()=>console.log('success')
            }
        )
    }

    return(
        <Drawer onClose={onClose}>
            <div className={cls.drawerContent}>
                <div className={cls.title}>
                    <div className={cls.titleInfo}>
                        <div className={cls.logo}>
                            {rfqsItem.data.rfq.buyer.logo_url && <Image src={rfqsItem.data.rfq.buyer.logo_url}width={32} height={32} alt={rfqsItem.data.rfq.buyer.name}/>}
                        </div>
                        <Title as="h3" size="lg">
                            {rfqsItem.data.rfq.title}
                        </Title>
                    </div>
                    <button onClick={onClose}>
                        <CloseIcon />
                    </button>
                </div>
                {hasResponse && 
                <div className={cls.tabsWrapper}>
                    <Tabs 
                        items={tabs}
                        value={activeTab}
                        onChange={setActiveTab}
                    />
                </div>

                }
                {activeTab=='info' && 
                <div className={cls.content}>
                    <div className={cls.contentItem}>
                        <div className={cls.contentItemTitle}>
                            <Title as="h3" size='md'>О заявке</Title>
                            <button>
                                <ChevronDropDownIcon/>
                            </button>
                        </div>
                        <div className={cls.infoRow}>
                            <div className={cls.infoTable}>
                                <span>Данные заявки</span>
                                <ul>
                                    <li>
                                        <span>ID заявки</span>
                                        <span>{rfqsItem.data.rfq.number}</span>
                                    </li>
                                    <li>
                                        <span>Дата публикации</span>
                                        <span>{formatUniversalDate(rfqsItem.data.rfq.created_at)}</span>
                                    </li>
                                    <li>
                                        <span>Город, регион</span>
                                        <span>{rfqsItem.data.rfq.city}</span>
                                    </li>
                                    <li>
                                        <span>Закупщик</span>
                                        <span>{rfqsItem.data.rfq.buyer.name}</span>
                                    </li>
                                    <li>
                                        <span>Объект</span>
                                        <span>{rfqsItem.data.rfq.object.display_name}</span>
                                    </li>
                                    <li>
                                        <span>Адрес объекта</span>
                                        <span>{rfqsItem.data.rfq.object.address}</span>
                                    </li>
                                    <li>
                                        <span>Уточнение</span>
                                        <span>{rfqsItem.data.rfq.object_note ?? 'Не указано'}</span>
                                    </li>
                                </ul>
                            </div>
                            <div className={cls.infoTable}>
                                <span>Текущий статус</span>
                                <ul>
                                    <li>
                                        <span>Статус</span>
                                        <StatusBadge status={rfqsItem.data.rfq.status}/>
                                    </li>
                                    <li>
                                        <span>Даты приема отлкиков</span>
                                        {(rfqsItem.data.rfq.published_at && rfqsItem.data.rfq.responses_until) && <span>{formatUniversalDate(rfqsItem.data.rfq.published_at)}-{formatUniversalDate(rfqsItem.data.rfq.responses_until)}</span>}
                                    </li>
                                    <li>
                                        <span>Отбор победителей</span>
                                        <span>В назначенный день</span>
                                    </li>
                                    <li>
                                        <span>Дата проведения итогов</span>
                                        {rfqsItem.data.rfq.results_at && <span>{formatUniversalDate(rfqsItem.data.rfq.results_at)}</span>}
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className={cls.infoTable}>
                            <span>Категории</span>
                            <ul className={cls.categoriesList}>
                                {rfqsItem.data.rfq.categories.map((cat)=>(<li key={cat.id}>
                                    <span>{cat.name}</span>
                                </li>))}
                            </ul>
                        </div>
                    </div>
                    <div className={cls.contentItem}>
                        <div className={cls.contentItemTitle}>
                            <Title as="h3" size='md'>Предмет закупки</Title>
                            <button>
                                <ChevronDropDownIcon/>
                            </button>
                        </div>
                        <div className={cls.tableWrapper}>
                            <table className={cls.table}>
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
                                    {rfqsItem.data.rfq.items.map((item, index)=>(
                                    <tr key={item.id}>
                                        <td>{index+1}</td>
                                        <td>{item.name}</td>
                                        <td>{item.brand ?? ''}</td>
                                        <td>{item.model}</td>
                                        <td>{item.quantity}</td>
                                        <td>{item.unit.name}</td>
                                    </tr>
                                    ))}

                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className={cls.contentItem}>
                        <div className={cls.contentItemTitle}>
                            <Title as="h3" size='md'>Условия доставки и оплаты</Title>
                            <button>
                                <ChevronDropDownIcon/>
                            </button>
                        </div>
                        <div className={cls.deliveryContent}>
                            <div className={cls.deliveryInfo}>
                                <ClockIcon />
                                <div className={cls.deliveryDetails}>
                                    <span>Срок поставки</span>
                                    <div>
                                        <span>Все товары</span>
                                        {rfqsItem.data.rfq.delivery_until && 
                                        <span>{formatUniversalDate(rfqsItem.data.rfq.delivery_until)}</span>}
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className={cls.deliveryInfo}>
                                    <DeliveriesIcon />
                                    <div className={cls.deliveryDetails}>
                                        <span>Условия доставки:</span>
                                        <div>
                                            <span>Доставка от поставщика</span>
                                        </div>
                                    </div>
                                </div>
                                <div className={cls.deliveryInfo}>
                                    <PaymentIcon />
                                    <div className={cls.deliveryDetails}>
                                        <span>Условия оплаты:</span>
                                        <div>
                                            <span>На усмотрение поставщика</span>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                    <div className={cls.contentItem}>
                        <div className={cls.contentItemTitle}>
                            <Title as="h3" size='md'>Техническая документация и вложения</Title>
                            <button>
                                <ChevronDropDownIcon/>
                            </button>
                        </div>
                        <ul className={cls.attachments}>
                            {rfqsItem.data.rfq.attachments.map((file)=>(
                                <li key={file.id}>
                                    <span>{file.name}</span>
                                    <div className={cls.actionBtns}>
                                        <Link href={file.url} target="_blank">
                                            <ViewIcon />
                                        </Link>
                                        <Link href={file.url} target="_blank">
                                            <DownloadIcon />
                                        </Link>
                                    </div>
                                </li>

                            ))}
                        </ul>
                    </div>
                    <div className={cls.contentItem}>
                        <div className={cls.contentItemTitle}>
                            <Title as="h3" size='md'>Контактная информация</Title>
                            <button>
                                <ChevronDropDownIcon/>
                            </button>
                        </div>
                        <div className={cls.contactInfoContent}>
                            <div className={cls.contactTable}>
                                <span>о поставщике</span>
                                <div className={cls.supplierDetails}>
                                    <div>
                                        <div className={cls.logoWrapper}>
                                            {rfqsItem.data.rfq.buyer.logo_url && <Image width={32} height={32} src={rfqsItem.data.rfq.buyer.logo_url} alt={rfqsItem.data.rfq.buyer.name}/>}
                                        </div>
                                        <span>{rfqsItem.data.rfq.buyer.name}</span>
                                    </div>
                                    <ul className={cls.contactTableList}
                                    >
                                        <li>
                                            <span>
                                                БИН
                                            </span>
                                            <div className={cls.copyContent}>
                                                <span>{rfqsItem.data.rfq.buyer.bin}</span>
                                                <CopyIcon />
                                            </div>
                                        </li>
                                        <li>
                                            <span>
                                                Телефон
                                            </span>
                                            <div className={cls.copyContent}>
                                                <span>{rfqsItem.data.rfq.contact_phone?? 'Не указан'}</span>
                                                <CopyIcon />
                                            </div>
                                        </li>
                                        <li>
                                            <span>
                                                Email
                                            </span>
                                            <div className={cls.copyContent}>
                                                <span>{rfqsItem.data.rfq.contact_email?? 'Не указан'}</span>
                                                <SendIcon />
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className={cls.contactTable}>
                                <span>ответственное лицо</span>
                                <div className={`${cls.supplierDetails}`}>
                                    <div className={cls.responsbilePerson}>
                                        <span>{rfqsItem.data.rfq.responsible.full_name}</span>
                                        <span>{rfqsItem.data.rfq.responsible.role_label}</span>
                                    </div>
                                    <ul className={cls.contactTableList}>
                                        <li>
                                            <span>
                                                Телефон
                                            </span>
                                            <div className={cls.copyContent}>
                                                <span>{rfqsItem.data.rfq.responsible.phone}</span>
                                                <CopyIcon />
                                            </div>
                                        </li>
                                        <li>
                                            <span>
                                                WhatsApp
                                            </span>
                                            <div className={cls.copyContent}>
                                                <span>{rfqsItem.data.rfq.responsible.phone}</span>
                                                <CopyIcon />
                                            </div>
                                        </li>
                                        <li>
                                            <span>
                                                Email
                                            </span>
                                            <div className={cls.copyContent}>
                                                <span>{rfqsItem.data.rfq.responsible.email ?? 'Не указан'}</span>
                                                <CopyIcon />
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>}
                {activeTab=='responses' && 
                <SupplierRfqsDrawerResponses />
                }
                <div className={cls.footer}>
                    {rfqsItem.data.rfq.responses.length == 0 &&
                    <button className={cls.resonseActionBtn}>
                        Откликнутся
                    </button>
                    }
                    <button>
                        <NoteIcon />
                        <span>Заметка</span>
                    </button>
                    <button>
                        <MessageIcon />
                        <span>Чат с закупщиком</span>
                    </button>
                    <button onClick={()=>handleAddToFavorite(id)}>
                        {rfqsItem.data.rfq.is_favorite ? <FavoriteFilledIcon />:<FavoriteIcon />}
                    </button>
                    <button>
                        <MoreIcon />
                    </button>
                </div>
            </div>
        </Drawer>
    )
}