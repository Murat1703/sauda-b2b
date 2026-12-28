import Title from '@/components/shared/ui/Title'
import cls from './SupplierDeliveriesContent.module.css'
import { formatShortDate } from '@/components/shared/lib/date/formatShortDate';
import { CalendarIcon, ChevronDropDownIcon, ChevronRightIcon, SearchIcon } from '@/components/shared/ui/icons';
import { useDeliveries, useDeliveriesSummary } from '@/components/modules/hooks/useDeliveries';
import { tabs, deliveriesTabFilter } from './supplier.deliveries.tabs.config';
import { useQueryTab } from '@/components/modules/hooks/useQueryTab';
import Tabs from '@/components/shared/ui/Tabs';
import FiltersList from '@/app/(dashboard)/suppliers/_components/SupplierItem/_components/FiltersList';
import FilterButton from '@/components/shared/ui/FilterButton';

export default function SupplierDeliveriesContent(){

    const today = new Date();

    const {deliveriesSummary} = useDeliveriesSummary({date: ""})


    const {activeTab, setActiveTab } = useQueryTab(
        'active',
        deliveriesTabFilter
    )

    const {deliveries} = useDeliveries(
        {
            tab: activeTab,
            per_page:10
        }
    );


    if (deliveriesSummary.isLoading) return <span>Загрузка...</span>
    if (deliveriesSummary.isError) return <span>{deliveriesSummary.error.message}</span>
    if (!deliveriesSummary.data) return

    if (deliveries.isLoading) return <span>Загрузка...</span>
    if (deliveries.isError) return <span>{deliveries.error.message}</span>
    if (!deliveries.data) return

    const tabsList = tabs.map(tab => ({
        ...tab,
        count: deliveries.data?.tabs[tab.value] ?? 0
    }));



    return(
        <div className={cls.supplierDeliveries}>
            <Title as='h3' size='xl'>
                Поставки
            </Title>
            <div className={cls.supplierDeliveriesInner}>
                <div className={cls.summary}>
                    <Title as='h3' size='md'>
                        Сводка на {formatShortDate(today)}, сегодня
                    </Title>
                    <div className={cls.summaryCounts}>
                        <div className={cls.summaryCount}>
                            <div>
                                <Title as='h3' size='md'>
                                    {deliveriesSummary.data.summary.accepted}
                                </Title>
                                <span>Потверждены</span>
                            </div>
                            <ChevronRightIcon />
                        </div>
                        <div className={cls.summaryCount}>
                            <div>
                                <Title as='h3' size='md'>
                                    {deliveriesSummary.data.summary.planned}
                                </Title>
                                <span>Запланировано</span>
                            </div>
                            <ChevronRightIcon />
                        </div>
                        <div className={cls.summaryCount}>
                            <div>
                                <Title as='h3' size='md'>
                                    {deliveriesSummary.data.summary.on_acceptance}
                                </Title>
                                <span>На потверждении</span>
                            </div>
                            <ChevronRightIcon />
                        </div>
                        <div className={cls.summaryCount}>
                            <div>
                                <Title as='h3' size='md'>
                                    {deliveriesSummary.data.summary.discrepancies}
                                </Title>
                                <span>Расхождения / Споры</span>
                            </div>
                            <ChevronRightIcon />
                        </div>
                    </div>
                </div>
                <Tabs 
                    items={tabsList}
                    value={activeTab}
                    onChange={setActiveTab}
                />
                <FiltersList>
                    <div className={cls.filtersLeft}>
                        <FilterButton>
                            <span>Статусы</span>
                            <ChevronDropDownIcon />
                        </FilterButton>
                        <FilterButton>
                            <span>Статусы</span>
                            <ChevronDropDownIcon />
                        </FilterButton>
                        <FilterButton>
                            <span>Период</span>
                            <CalendarIcon />
                        </FilterButton>
                    </div>
                    <div className={cls.filtersRight}>
                        <div>
                            <span>По № поставки</span>
                            <ChevronDropDownIcon />
                        </div>
                        <input placeholder='Поиск'/>
                        <SearchIcon />
                    </div>
                </FiltersList>
            </div>
        </div>
    )
}