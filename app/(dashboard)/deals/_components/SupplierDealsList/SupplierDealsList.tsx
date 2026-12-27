import cls from './SupplierDealsList.module.css'
import SupplierDealListItem from './SupplierDealListItem'
import { DealListItem } from '@/components/modules/types/deals.types'
import { useDrawer } from '@/components/modules/hooks/useDrawer'
import SupplierDealDrawer from './SupplierDealDrawer'

type Props = {
    deals: DealListItem[]
}

export default function SupplierDealsList({deals}:Props){
    const drawer = useDrawer();

    return(
        <ul className={cls.list}>
            {deals.map((deal)=>(
                <SupplierDealListItem key={deal.id} deal={deal} showDrawer={()=>drawer.open(deal.id)}/>
            ))}
            {drawer.id!==null && <SupplierDealDrawer id={drawer.id} onClose={()=>drawer.close()}/>}
        </ul>
    )
}