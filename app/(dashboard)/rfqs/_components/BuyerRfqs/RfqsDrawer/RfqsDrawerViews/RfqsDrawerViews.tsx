import { RfqsViewsResponse } from "@/components/modules/types/rfqs.types"
import cls from './RfqsDrawerViews.module.css'
import { formatDateTime } from "@/components/shared/lib/date/formatDateTime"
import Image from "next/image"
import { LikeIcon, ShowMoreIcon } from "@/components/shared/ui/icons"
import { useRfqsItemViews } from "@/components/modules/hooks/useRfqs"

type Props = {
    id: number
}

export default function RfqsDrawerViews({id}:Props){

    const { rfqsItemViews : {
        data, isError, isLoading, error
    }} = useRfqsItemViews(id,{
    });

    if (!data) return
    if (isLoading) return <span>Загрузка...</span>
    if (isError) return <span>{error.message}</span>

    console.log(data)

    return(
        <ul className={cls.viewsList}>
            {data?.data.map((item, index)=>(
                <li key={index} className={cls.viewItem}>
                    <div className={cls.info}>
                        <div className={cls.logo}>
                            {item.supplier.logo_url !== null && 
                            <Image 
                                src={item.supplier.logo_url}
                                width={32}
                                height={32}
                                alt={item.supplier.name}
                            /> }
                        </div>
                        <span>{item.supplier.name}</span>
                        <span>{formatDateTime(item.viewed_at)}</span>
                    </div>
                    <div className={cls.buttons}>
                        <button>
                            <LikeIcon />
                        </button>
                        <button>
                            <ShowMoreIcon />
                        </button>
                    </div>
                </li>
            ))}
        </ul>
    )
}