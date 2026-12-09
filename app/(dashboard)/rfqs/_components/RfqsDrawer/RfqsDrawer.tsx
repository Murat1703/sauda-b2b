import Title from '@/components/shared/ui/Title';
import cls from './RfqsDrawer.module.css'
import { CancelIcon, CloseIcon, CommentIcon, DownloadIcon } from '@/components/shared/ui/icons';
import Button from '@/components/shared/ui/Button';
import Tabs from '@/components/shared/ui/Tabs';
import { useQueryTab } from '@/components/modules/hooks/useQueryTab';
import { tabs, rfqsDrawerFilters } from './RfqsDrawerConfig';
import RfqsDrawerInfo from './RfqsDrawerInfo';
import RfqsDelivery from './RfqsDelivery';
import RfqsAttachments from './RfqsAttachements';
import RfqsDrawerViews from './RfqsDrawerViews';
import { useRfqsItem, useRfqsItemResonses } from '@/components/modules/hooks/useRfqs';
import RfqsDrawerResponses from './RfqsDrawerResponses';

type RfqsDrawerProps = {
    id: number ,
    onClose: () => void
}
export default function RfqsDrawer({id, onClose}:RfqsDrawerProps){

    const {rfqsItem} = useRfqsItem(id);


    const { activeTab, setActiveTab } = useQueryTab(
            'info',
            rfqsDrawerFilters,
    );
    
  if (!rfqsItem.data) return <span>Загрузка</span>


  const rfqsTabs = tabs.map(tab => ({
      ...tab,
      count: tab.value== 'reviews' ? rfqsItem?.data?.rfq.stats?.views_count: tab.value == 'responses' ? rfqsItem?.data?.rfq.stats?.responses_count: 0 
  }));

    if (!rfqsItem.data) return



    return(
        <div className={cls.drawerContent}>
            <div className={cls.drawerHeader}>
                <Title as="h3" size='lg'>
                    {rfqsItem.data.rfq.title}
                </Title>
                <button onClick={onClose}>
                    <CloseIcon />
                </button>
            </div>
            <div className={cls.drawerInner}>
                <Tabs 
                    items={rfqsTabs}
                    value={activeTab}
                    onChange={setActiveTab}
                />
                {activeTab=='info' && <RfqsDrawerInfo rfq={rfqsItem.data.rfq}/>}
                {activeTab=='reviews' && <RfqsDrawerViews id={id}/>}
                {activeTab=='responses' && <RfqsDrawerResponses id={id}/>}
                <RfqsDelivery rfq={rfqsItem.data.rfq}/>
                <RfqsAttachments rfq={rfqsItem.data.rfq}/>
            </div>
            <div className={cls.drawerFooter}>
                <Button>
                    <CancelIcon />
                    <span>Отменить заявку</span>
                </Button>
                <Button>
                    <CommentIcon />
                    <span>Комментировать</span>
                </Button>
                <Button>
                    <DownloadIcon />
                    <span>Скачать пакет документов</span>
                </Button>
            </div>
        </div>
    )
}