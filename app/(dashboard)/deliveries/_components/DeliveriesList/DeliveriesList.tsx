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

type tabsListItem = {
    value: string, 
    label: string, 
    count?: number
}
type Props = {
    deliveries: DeliveryItem[],
    tabsList: TabItem<DeliveriesTabFilter>[],
    activeTab: DeliveriesTabFilter,
    setActiveTab: (tab: DeliveriesTabFilter)=>void
}

type groupByDateProps = {
    items: DeliveryItem[],
    date: string,
}

export default function DeliveriesList({deliveries,tabsList, activeTab , setActiveTab}:Props){

    console.log(deliveries)

    const groupedDeliveries = groupByDate(
        deliveries,
        item => item.planned_date
    );
    console.log('groupedDeliveries = ',groupedDeliveries)
    return(
        <div className={cls.deliveriesList}>
            <Tabs 
                items={tabsList}
                value={activeTab}
                onChange={setActiveTab}
            />
            <FiltersList>
                Filters
            </FiltersList>
            <div className={cls.listContent}>
                {groupedDeliveries.map((deliveryItem:groupByDateProps, index:number)=>(
                    <div key={index} className={cls.gr}>
                        <Title as='h3' size='md'>
                            {formatGroupDate(deliveryItem.date)}
                        </Title>
                        {deliveryItem.items.map((item, idx)=>(
                            <div key={idx}>
                                {item.number}
                            </div>

                        ))}
                    </div>
                ))}
            </div>

        </div>
    )
}