import cls from './DeliveriesList.module.css'
import { useQueryTab } from '@/components/modules/hooks/useQueryTab'
import { deliveriesTabFilter  } from './DeliveriesTabs.config'
import { tabs } from './DeliveriesTabs.config'
import { DeliveriesResponse } from '@/components/modules/types/deliveries.types'
import type { DeliveriesTabFilter } from '@/components/modules/types/deliveries.types'
import { TabItem } from '@/components/shared/ui/Tabs'
import Tabs from '@/components/shared/ui/Tabs'
import FiltersList from '@/app/(dashboard)/suppliers/_components/SupplierItem/_components/FiltersList'
import { DeliveryItem } from '@/components/modules/types/dashboard.buyer.types'
import Title from '@/components/shared/ui/Title'
import { formatGroupDate } from '@/components/shared/lib/date/formatGroupDate'
import { groupByDate } from '@/components/shared/lib/date/groupByDate'
import StatusBadge from '@/components/shared/ui/StatusBadge'
import { CalendarIcon, ChevronDropDownIcon, SearchIcon, ShowMoreIcon } from '@/components/shared/ui/icons'
import FilterButton from '@/components/shared/ui/FilterButton'

type tabsListItem = {
    value: string, 
    label: string, 
    count?: number
}
type Props = {
    searchString: string,
    setSearchString: (value:string)=>void;
    deliveries: DeliveryItem[],
    tabsList: TabItem<DeliveriesTabFilter>[],
    activeTab: DeliveriesTabFilter,
    setActiveTab: (tab: DeliveriesTabFilter)=>void
}

type groupByDateProps = {
    items: DeliveryItem[],
    date: string,
}

export default function DeliveriesList({searchString, setSearchString, deliveries,tabsList, activeTab, setActiveTab}:Props){

    console.log(deliveries)

    const groupedDeliveries = groupByDate(
        deliveries,
        item => item.planned_date
    );
    // console.log('groupedDeliveries = ',groupedDeliveries)
    return(
        <div className={cls.deliveriesList}>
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
                        <span>Объекты</span>
                        <ChevronDropDownIcon />
                    </FilterButton>
                    <FilterButton>
                        <span>Период</span>
                        <CalendarIcon />
                    </FilterButton>
                </div>
                <div className={cls.filterByNum}>
                    <div className={cls.searchBy}>
                        <span>По № доставки</span>
                        <ChevronDropDownIcon />
                    </div>
                    <input className={cls.input} value={searchString} onChange={(e)=>setSearchString(e.target.value)}/>
                    <SearchIcon />
                </div>
            </FiltersList>
            <div className={cls.listContent}>
                {groupedDeliveries.map((deliveryItem:groupByDateProps, index:number)=>(
                    <div key={index} className={cls.groupItem}>
                        <Title as='h3' size='md'>
                            {formatGroupDate(deliveryItem.date)}
                        </Title>
                        {deliveryItem.items.map((item, idx)=>(
                            <div key={idx}>
                                <table className={cls.table}>
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Дата</th>
                                            <th>Время</th>
                                            <th>Объект</th>
                                            <th>Поставщик</th>
                                            <th>Позиций</th>
                                            <th>Статус</th>
                                            <th></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>{item.number}</td>
                                            <td>{item.planned_date}</td>
                                            <td>{item.time_from}-{item.time_to}</td>
                                            <td>{item.object.display_name}</td>
                                            <td>{item.counterparty.name}</td>
                                            <td>{item.items_count}</td>
                                            <td>
                                                <StatusBadge status={item.status}/>
                                            </td>
                                            <td>
                                                <ShowMoreIcon/>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                        ))}
                    </div>
                ))}
            </div>

        </div>
    )
}