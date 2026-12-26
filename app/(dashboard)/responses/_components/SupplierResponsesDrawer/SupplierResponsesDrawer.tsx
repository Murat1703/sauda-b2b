import Drawer from "@/components/shared/ui/Drawer";
import cls from './SupplierResponsesDrawer.module.css'
import Title from "@/components/shared/ui/Title";
import { CloseIcon } from "@/components/shared/ui/icons";
import { useSupplierResponseItem } from "@/components/modules/hooks/useResponses";
import { useRfqsItem, useSupplierRfqsItem } from "@/components/modules/hooks/useRfqs";

type Props = {
    id:number,
    onClose: ()=>void,
}
export default function SupplierResponsesDrawer({id,onClose}:Props){

    const {responseSupplierItem} = useSupplierResponseItem(id);
    // const {rfqsItem} = useSupplierRfqsItem(responseSupplierItem?.data?.response.rfq_id)

    if (responseSupplierItem.isLoading) return <span>Загрузка...</span>
    if (responseSupplierItem.isError) return <span>{responseSupplierItem.error.message}</span>
    if (!responseSupplierItem.data) return

    // if (rfqsItem.isLoading) return <span>Загрузка...</span>
    // if (rfqsItem.isError) return <span>{rfqsItem.error.message}</span>
    // if (!rfqsItem.data) return

    console.log(responseSupplierItem.data)

    return(
        <Drawer onClose={onClose}>
            <div className={cls.title}>
                <div>
                    <div className={cls.logo}></div>
                    <Title as="h3" size="lg">
                        {'we2'}
                    </Title>
                </div>
                <button onClick={onClose}><CloseIcon/></button>
            </div>
            ID={id}
        </Drawer>
    )
}