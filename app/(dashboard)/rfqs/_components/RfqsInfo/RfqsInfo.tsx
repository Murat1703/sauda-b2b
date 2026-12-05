import Tabs from '@/components/shared/ui/Tabs'
import cls from './RfqsInfo.module.css'
import type { RfqsResponse } from '@/components/modules/types/rfqs.types'
import { tabs, rfqsFilters } from '../../rfqs.config'
import { useQueryTab } from '@/components/modules/hooks/useQueryTab'
type Props = {
    rfqs: RfqsResponse
}

export default function RfqsInfo({rfqs}:Props){
    console.log('rfqsInfo = ',rfqs);

  const { activeTab, setActiveTab } = useQueryTab(
        'all',
        rfqsFilters,
  );
    const rfqsTabs = tabs.map(tab => ({
        ...tab,
        count: rfqs?.tabs?.[tab.value] ?? 0
    }));


    return(
        <div className={cls.rfqsInfo}>
            <Tabs 
                items={rfqsTabs}
                value={activeTab}
                onChange={setActiveTab}
            />
        </div>
    )
}