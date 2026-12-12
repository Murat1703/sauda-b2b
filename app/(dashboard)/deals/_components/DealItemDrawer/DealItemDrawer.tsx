import Title from '@/components/shared/ui/Title'
import cls from './DealItemDrawer.module.css'
import { useDealItem } from '@/components/modules/hooks/useDeals'
import { CloseIcon, CommentIcon, DownloadIcon ,HistoryIcon, MoreIcon } from '@/components/shared/ui/icons'
import Tabs from '@/components/shared/ui/Tabs'
import { dealDrawerTabsList } from './DealDrawer.tabs.config'
import DealItemInfoTab from './DealItemInfoTab'
import type { DealDrawerTabItem } from './DealDrawer.types'
import DealItemDeliveriesTab from './DealItemDeliveriesTab'
import DealItemPaymentsTab from './DealItemPaymentsTab'
import DealItemDocumentsTab from './DealItemDocumentsTab'

type Props = {
    activeTab: DealDrawerTabItem,
    onChangeTab: (tab: DealDrawerTabItem)=>void,
    id: number,
    onClose: ()=>void
}
export default function DealItemDrawer({activeTab, onChangeTab, onClose, id}:Props){

    const {dealItem: {
        data,
        isLoading,
        isError, error
    }} = useDealItem(id);



//   const { activeTab, setActiveTab } = useQueryTab(
//         'info',
//         dealDrawerAllowedTabs,
//   );

    const dealDrawerTabs = dealDrawerTabsList.map(tab => ({
        ...tab,
    }));
    
    if (isLoading) return 
    if (isError) return <span>{error.message}</span>
    if (!data) return



    return(
        <div className={cls.dealItemDrawer} onClick={onClose}>
            <div className={cls.dealItemContent} onClick={(e)=>e.stopPropagation()}>
                <div className={cls.title}>
                    <Title as='h3' size='lg'>
                        Сделка {data.deal.number}
                    </Title>
                    <button onClick={onClose}>
                        <CloseIcon />
                    </button>
                </div>
                <div className={cls.dealItemDrawerContent}>
                    <div>
                        <Tabs 
                            items={dealDrawerTabs}
                            value={activeTab}
                            onChange={onChangeTab}
                        />
                    </div>
                    <div className={cls.dealItemInfoTabContent}>
                        {activeTab == 'info' && <DealItemInfoTab deal={data.deal}/>}
                        {activeTab == 'deliveries' && <DealItemDeliveriesTab deal={data.deal}/>}
                        {activeTab == 'payments' && <DealItemPaymentsTab deal={data.deal}/>}
                        {activeTab == 'documents' && <DealItemDocumentsTab deal={data.deal}/>}
                    </div>

                </div>
                <div className={cls.drawerFooter}>
                    <button>
                        <CommentIcon />
                        <span>Комментировать</span>
                    </button>
                    <button>
                        <DownloadIcon />
                        <span>Скачать пакет документов</span>
                    </button>
                    <button>
                        <HistoryIcon />
                        <span>Журнал событий</span>
                    </button>
                    <button>
                        <MoreIcon/>
                    </button>
                </div>
            </div>
        </div>
    )
}