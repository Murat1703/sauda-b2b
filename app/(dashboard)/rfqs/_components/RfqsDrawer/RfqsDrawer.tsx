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
import { useCancelRfq, useDownloadRfq, useRfqsItem, useRfqsItemResonses } from '@/components/modules/hooks/useRfqs';
import RfqsDrawerResponses from './RfqsDrawerResponses';
import { isAxiosError } from 'axios';
import Drawer from '@/components/shared/ui/Drawer';

type RfqsDrawerProps = {
    id: number ,
    onClose: () => void
}
export default function RfqsDrawer({id, onClose}:RfqsDrawerProps){

    const {rfqsItem} = useRfqsItem(id);

    const {cancelRfq} = useCancelRfq();

    const { downloadRfq } = useDownloadRfq();

    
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
        <Drawer onClose={onClose}>
            <div className={cls.drawerHeader}>
                <Title as="h3" size='lg'>
                    {rfqsItem.data.rfq.title}
                </Title>
                {cancelRfq.isError && (
                    <span className={cls.error}>
                        {isAxiosError(cancelRfq.error)
                            ? cancelRfq.error.response?.data?.message
                                ?? cancelRfq.error.message
                            : cancelRfq.error.message}
                    </span>
                )}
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
                <div className={cls.tabContent}>
                    {activeTab=='info' && <RfqsDrawerInfo rfq={rfqsItem.data.rfq}/>}
                    {activeTab=='reviews' && <RfqsDrawerViews id={id}/>}
                    {activeTab=='responses' && <RfqsDrawerResponses id={id}/>}
                    <RfqsDelivery rfq={rfqsItem.data.rfq}/>
                    <RfqsAttachments rfq={rfqsItem.data.rfq}/>
                </div>
            </div>
            <div className={cls.drawerFooter}>
                <Button onClick={()=>
                    cancelRfq.mutate(id, {
                        onSuccess: (data) => {
                            console.log('Заявка отменена:', data);
                        }
                    })
                }>
                    <CancelIcon />
                    <span>Отменить заявку</span>
                </Button>
                <Button>
                    <CommentIcon />
                    <span>Комментировать</span>
                </Button>
                <Button onClick={()=>downloadRfq.mutate(id)}>
                    <DownloadIcon />
                    <span>Скачать пакет документов</span>
                </Button>
            </div>

        </Drawer>
    )
}