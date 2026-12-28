import type { RfqsSupplierListItem } from "@/components/modules/types/rfqs.supplier.types"
import cls from './SupplierRfqsListItems.module.css'
import SupplierRfqsListItem from "../SupplierRfqsListItem/SupplierRfqsListItem"
import { useDrawer } from "@/components/modules/hooks/useDrawer"
import SupplierRfqsDrawer from "../SupplierRfqsDrawer"


type Props = {
    rfqs: RfqsSupplierListItem[]
}
export default function SupplierRfqsListItems({rfqs}:Props){

    const drawer = useDrawer();

    const handleOpenDrawer = (id:number) =>{
        drawer.open(id)
    }
    const handleCloseDrawer = () =>{
        drawer.close();
    }


    return(
        <ul className={cls.list}>
            {rfqs.map((item)=>(
                <SupplierRfqsListItem key={item.id} rfq={item} showDrawer={handleOpenDrawer}/>
            ))}
            {drawer.id!==null && <SupplierRfqsDrawer id={drawer.id} onClose={handleCloseDrawer}/>}
        </ul>
    )
}