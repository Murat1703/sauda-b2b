import Title from '@/components/shared/ui/Title';
import cls from './RfqsDrawer.module.css'
import { useRfqs } from '@/components/modules/hooks/useRfqs'
import { CancelIcon, CloseIcon, CommentIcon, DownloadIcon } from '@/components/shared/ui/icons';
import Button from '@/components/shared/ui/Button';
import Tabs from '@/components/shared/ui/Tabs';
import { useState } from 'react';
import { useQueryTab } from '@/components/modules/hooks/useQueryTab';
import { tabs, rfqsDrawerFilters } from './RfqsDrawerConfig';
import RfqsDrawerInfo from './RfqsDrawerInfo';

type RfqsDrawerProps = {
    id: number ,
    onClose: () => void
}
export default function RfqsDrawer({id, onClose}:RfqsDrawerProps){
    const {
        rfqsItem:{
            data, 
            isLoading, 
            isError,
            error
        }
    } = useRfqs({},id);

    console.log(data?.rfq)

  const { activeTab, setActiveTab } = useQueryTab(
        'info',
        rfqsDrawerFilters,
  );


    if( isLoading ) return <span>Загрузка информации</span>


    
//   const {filters, setFilter, resetFilters} = useSupplierFilters();

//   const { 
//     suppliers: {
//       data,
//       isLoading, 
//       isFetching,
//       isError,
//       isPlaceholderData,
//       error
//     }
//   } = useSuppliers({
//     tab:activeTab,
//     page,
//     per_page: perPage,
//     filters: {
//       ...filters,
//     }
//   });
  


  const rfqsTabs = tabs.map(tab => ({
      ...tab,
      count: tab.value== 'reviews' ? data?.rfq?.stats?.views_count: tab.value == 'responses' ? data?.rfq?.stats?.responses_count: "" 
  }));

//     const handlePerPageChange = (value: number) => {
//         setPerPage(value);
//         setPage(1);
//     };



    return(
        <div className={cls.drawerContent}>
            <div className={cls.drawerHeader}>
                <Title as="h3" size='lg'>
                    {data.rfq.title}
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
                {activeTab=='info' && <RfqsDrawerInfo rfq={data.rfq}/>}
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