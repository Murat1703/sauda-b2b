'use client'
import DashboardMetricsCounter from '@/components/widgets/DashboardMetrics/DashboardMetricsCounter'
import cls from './SupplierDrawerInfo.module.css'
import Title from '@/components/shared/ui/Title'
import { CopyIcon, StarIcon } from '@/components/shared/ui/icons'
import { formatShortDate } from '@/components/shared/lib/date/formatShortDate'
import DashboardMetrics from '@/components/widgets/DashboardMetrics/DashboardMetrics'
import { useSupplierItem } from '@/components/modules/hooks/useSuppliers'

type props = {
    id: number
}

export default function SupplierDrawerInfo({id}:props){

    // const {data, isLoading, error} = useSupplierDrawerInfo(id);

    const {
        supplier:{
        data, isLoading, isError, error
    }} = useSupplierItem(id)

    if (isLoading) return <span>Загрузка...</span>
    if (isError) return <span>{error.message}</span>
    if (!data) return

    console.log('SupplierDrawerInfo', data)

    return(
        <div className={cls.supplierDrawerInfo}>
            {data.supplier.is_blacklisted && 
            <DashboardMetrics className={cls.supplierDrawerBlackList}>
                <div className={cls.supplierInfoDrawerBlackListTitle}>
                    <Title as='h4' size='md'>
                        Поставщик в черном списке
                    </Title>
                    <span>Причина: {data.supplier.blacklist_reason?.text}</span>
                </div>
                {data.supplier.blacklist_reason?.name !==null && <span className={cls.blackListAdded}>Добавил: {data.supplier.blacklist_reason?.name}</span>}
            </DashboardMetrics>}
            <div className={cls.supplierDrawerInfoCounters}>
                <DashboardMetricsCounter className={cls.supplierInfoCounter}>
                    <div>
                        <div>
                            <Title as='h3' size='lg'>
                                {data.supplier.stats.rating ? data.supplier.stats.rating : '0'}
                            </Title>
                            <StarIcon />
                        </div>
                        <span>Рейтинг</span>
                    </div>
                </DashboardMetricsCounter>
                <DashboardMetricsCounter className={cls.supplierInfoCounter}>
                    <div>
                        <div>
                            <Title as='h3' size='lg'>
                                {data.supplier.stats.deals_count}
                            </Title>
                        </div>
                        <span>Всего сделок</span>
                    </div>
                </DashboardMetricsCounter>
                <DashboardMetricsCounter className={cls.supplierInfoCounter}>
                    <div>
                        <div>
                            <Title as='h3' size='lg'>
                                {data.supplier.stats.deals_amount}₸
                            </Title>
                        </div>
                        <span>Всего сделок</span>
                    </div>
                </DashboardMetricsCounter>
                <DashboardMetricsCounter className={cls.supplierInfoCounter}>
                    <div>
                        <div>
                            <Title as='h3' size='lg'>
                                {data.supplier.stats.disputes_count}
                            </Title>
                        </div>
                        <span>Расхождений и споров</span>
                    </div>
                </DashboardMetricsCounter>
            </div>
            <div className={cls.supplierTablesInfo}>
                <Title as='h4' size='md'>Основая информация</Title>
                <div className={cls.supplierTablesInfoRow}>
                    <div className={cls.left}>
                        <div className={cls.infoTable}>
                            <div className={cls.tableHeader}>
                                <span>Данные</span>
                            </div>
                            <ul className={cls.tableInfoBody}>
                                <li>
                                    <span>ID поставщика</span>
                                    <span>{data.supplier.number}</span>
                                </li>
                                <li>
                                    <span>Дата добавления</span>
                                    <span>{formatShortDate(data.supplier.registered_at)}</span>
                                </li>
                                <li>
                                    <span>Работает на платформе</span>
                                    <span>{data.supplier.days_on_platform}</span>
                                </li>
                                <li>
                                    <span>Регионы доставки</span>
                                    <div>{data.supplier.delivery_regions.map((item, index)=><span key={index}>{item}</span>)}</div>
                                </li>
                                <li>
                                    <span>Собственная доставка</span>
                                    <span>{data.supplier.has_own_delivery == true ? 'Есть': 'Нет'}</span>
                                </li>
                            </ul>
                        </div>
                        <div className={cls.infoTable}>
                            <div className={cls.tableHeader}>
                                <span>Реквизиты</span>
                            </div>
                            <ul className={cls.tableInfoBody}>
                                <li>
                                    <span>БИН</span>
                                    <div className={cls.tableInfoBodyCopyRow}>
                                        <span>{data.supplier.requisites.bin}</span>
                                        <button>
                                            <CopyIcon />
                                        </button>
                                    </div>
                                </li>
                                <li>
                                    <span>IBAN</span>
                                    <div className={cls.tableInfoBodyCopyRow}>
                                        <span>{data.supplier.requisites.iban}</span>
                                        <button>
                                            <CopyIcon/>
                                        </button>
                                    </div>
                                </li>
                                <li>
                                    <span>Наим. банка</span>
                                    <div className={cls.tableInfoBodyCopyRow}>
                                        <span>{data.supplier.requisites.bank_name}</span>
                                        <button>
                                            <CopyIcon />
                                        </button>
                                    </div>
                                </li>
                                <li>
                                    <span>БИК</span>
                                    <div className={cls.tableInfoBodyCopyRow}>
                                        <span>{data.supplier.requisites.bik}</span>
                                        <button>
                                            <CopyIcon/>
                                        </button>
                                    </div>
                                </li>
                                <li>
                                    <span>ФИО владельца</span>
                                    <div className={cls.tableInfoBodyCopyRow}>
                                        <span>{data.supplier.requisites.owner_name? data.supplier.requisites.owner_name: 'Не указан'}</span>
                                        <button>
                                            <CopyIcon />
                                        </button>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className={cls.right}>
                        <div className={cls.infoTable}>
                            <div className={cls.tableHeader}>
                                <span>Контактная информация</span>
                            </div>
                            <ul className={cls.tableInfoBody}>
                                <li>
                                    <span>Телефон</span>
                                    <div className={cls.tableInfoBodyCopyRow}>
                                        <span>{data.supplier.contacts.phone}</span>
                                        <button>
                                            <CopyIcon />
                                        </button>
                                    </div>
                                </li>
                                <li>
                                    <span>Whatsapp</span>
                                    <div className={cls.tableInfoBodyCopyRow}>
                                        <span>{data.supplier.contacts.whatsapp}</span>
                                        <button>
                                            <CopyIcon/>
                                        </button>
                                    </div>
                                </li>
                                <li>
                                    <span>Телеграм</span>
                                    <div className={cls.tableInfoBodyCopyRow}>
                                        <span>{data.supplier.contacts.telegram}</span>
                                        <button>
                                            <CopyIcon />
                                        </button>
                                    </div>
                                </li>
                                <li>
                                    <span>Email</span>
                                    <div className={cls.tableInfoBodyCopyRow}>
                                        <span>{data.supplier.contacts.email}</span>
                                        <button>
                                            <CopyIcon/>
                                        </button>
                                    </div>
                                </li>
                                <li>
                                    <span>Адрес</span>
                                    <span>{data.supplier.contacts.address? data.supplier.contacts.address: 'Не указан'}</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}