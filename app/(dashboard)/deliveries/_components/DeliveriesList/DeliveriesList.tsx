import cls from './DeliveriesList.module.css'
import { useQueryTab } from '@/components/modules/hooks/useQueryTab'
import { deliveriesTabFilter  } from './DeliveriesTabs.config'
import { tabs } from './DeliveriesTabs.config'
import { DeliveriesResponse } from '@/components/modules/types/deliveries.types'
import type { DeliveriesTabFilter } from '@/components/modules/types/deliveries.types'
import { TabItem } from '@/components/shared/ui/Tabs'
import Tabs from '@/components/shared/ui/Tabs'

type tabsListItem = {
    value: string, 
    label: string, 
    count?: number
}
type Props = {
    tabsList: TabItem<DeliveriesTabFilter>[],
    activeTab: DeliveriesTabFilter,
    setActiveTab: (tab: DeliveriesTabFilter)=>void
}

export default function DeliveriesList({tabsList, activeTab , setActiveTab}:Props){

    console.log(activeTab)

    return(
        <div className={cls.deliveriesList}>
            <Tabs 
                items={tabsList}
                value={activeTab}
                onChange={setActiveTab}
            />

        </div>
    )
}