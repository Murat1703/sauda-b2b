import { RfqsViewsResponse } from "@/components/modules/types/rfqs.types"
import cls from './RfqsDrawerViews.module.css'
import { formatDateTime } from "@/components/shared/lib/date/formatDateTime"
import Image from "next/image"
import { LikeIcon, ShowMoreIcon } from "@/components/shared/ui/icons"

type Props = {
    views: RfqsViewsResponse
}

export default function RfqsDrawerViews({views}:Props){
    console.log(views)
    return(
        <ul className={cls.viewsList}>
            {views?.data.map((item, index)=>(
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