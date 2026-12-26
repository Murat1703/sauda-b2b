import cls from './SupplierDealsList.module.css'
import SupplierDealListItem from './SupplierDealListItem'
import { DealListItem } from '@/components/modules/types/deals.types'

type Props = {
    deals: DealListItem[]
}

export default function SupplierDealsList({deals}:Props){
    return(
        <ul className={cls.list}>
            {deals.map((deal)=>(
                <SupplierDealListItem key={deal.id} deal={deal}/>
            ))}
        </ul>
    )
}