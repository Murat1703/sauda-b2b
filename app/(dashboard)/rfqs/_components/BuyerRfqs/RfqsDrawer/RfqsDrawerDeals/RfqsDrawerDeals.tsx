import { useRfqsItemDeals } from '@/components/modules/hooks/useRfqs'
import cls from './RfqsDrawerDeals.module.css'
import { ShowMoreIcon } from '@/components/shared/ui/icons'
import StatusBadge from '@/components/shared/ui/StatusBadge'


type Props = {
    id:number
}
export default function RfqsDrawerDeals({id}:Props){
    const {rfqsItemDeals} = useRfqsItemDeals(id)

    if (rfqsItemDeals.isLoading) return <span>Загрузка списка сделок...</span>
    if (rfqsItemDeals.isError) return <span>{rfqsItemDeals.error.message}</span>
    if (!rfqsItemDeals.data) return

    console.log(rfqsItemDeals.data)

    return(
        <ul className={cls.dealsList}>
            {rfqsItemDeals.data.deals.map((deal)=>(
                <li className={cls.dealItem} key={deal.id}>
                    <div className={cls.left}>
                        <div className={cls.dealsTitle}>
                            <p>{deal.number}</p>
                            <div>
                                <span>{deal.supplier.name}</span>
                                {/* <span>{deal.supplier.}</span> */}
                            </div>
                        </div>
                    </div>
                    <div className={cls.right}>
                        <div className={cls.statusWrapper}>
                            <StatusBadge status={deal.status}/>
                        </div>
                        <button>
                            <ShowMoreIcon/>
                        </button>
                    </div>
                </li>
            ))}
        </ul>
    )
}