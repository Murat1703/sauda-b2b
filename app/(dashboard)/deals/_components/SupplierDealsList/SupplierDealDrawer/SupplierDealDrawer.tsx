import { useSupplierDealItem } from "@/components/modules/hooks/useDeals";
import Drawer from "@/components/shared/ui/Drawer";
import cls from './SupplierDealDrawer.module.css'
import { CloseIcon, EditIcon, HistoryIcon, MessageIcon, MoreIcon } from "@/components/shared/ui/icons";
import Title from "@/components/shared/ui/Title";
import { useQueryTab } from "@/components/modules/hooks/useQueryTab";
import { supplierDrawerTabs, tabs } from "./SupplierDealDrawerTabs.config";
import Tabs from "@/components/shared/ui/Tabs";
import SupplierDrawerInfo from "./SupplierDrawerInfo";
import SupplierDrawerDeals from "@/app/(dashboard)/suppliers/_components/SupplierDrawer/SupplierDrawerDeals";
import SupplierDrawerDeliveries from "./SupplierDrawerDeliveries";
import SupplierDrawerPayments from "./SupplierDrawerPayments";
import SupplierDealDrawerDocuments from "./SupplierDealDrawerDocuments";

type Props = {
    id:number,
    onClose: () =>void
}
export default function SupplierDealDrawer({id,onClose}:Props){

    const {dealItem} = useSupplierDealItem(id);

    const { activeTab, setActiveTab } = useQueryTab(
            'info',
            supplierDrawerTabs,
    );
    
  const supplierDealDrawerTabs = tabs.map(tab => ({
      ...tab,
    //   count: tab.value== 'reviews' ? rfqsItem?.data?.rfq.stats?.views_count: tab.value == 'responses' ? rfqsItem?.data?.rfq.stats?.responses_count: 0 
  }));


    console.log(dealItem?.data)
    if (dealItem.isLoading) return <span>Загрузка...</span>
    if (dealItem.isError) return <span>{dealItem.error.message}</span>
    if (!dealItem.data) return 

    console.log(dealItem.data)

    return(
        <Drawer onClose={()=>{onClose();}}>
            <div className={cls.title}>
                <div>
                    <div className={cls.logo}></div>
                    <Title as="h3" size="lg">Сделка {dealItem.data.deal.number}</Title>
                </div>
                <button onClick={onClose}>
                    <CloseIcon />
                </button>
            </div>
            <div className={cls.content}>
                <div className={cls.contentTabs}>
                    <Tabs 
                        items={tabs}
                        onChange={setActiveTab}
                        value={activeTab}
                    />
                </div>
                <div className={cls.contentInner}>
                    {activeTab == 'info' 
                    && <SupplierDrawerInfo deal={dealItem.data.deal}/>}
                    {activeTab == 'deliveries' 
                    && <SupplierDrawerDeliveries id={dealItem.data.deal.id}/>}
                    {activeTab == 'payments' 
                    && <SupplierDrawerPayments id={dealItem.data.deal.id}/>}
                    {activeTab == 'documents' 
                    && <SupplierDealDrawerDocuments id={dealItem.data.deal.id}/>}
                </div>
                <div className={cls.footer}>
                    <button>
                        <EditIcon />
                        <span>Заметка</span>
                    </button>
                    <button>
                        <MessageIcon />
                        <span>Чат по сделке</span>
                    </button>
                    <button>
                        <HistoryIcon />
                        <span>Журнал событий</span>
                    </button>
                    <button>
                        <MoreIcon />
                    </button>
                </div>
            </div>
        </Drawer>
    )
}