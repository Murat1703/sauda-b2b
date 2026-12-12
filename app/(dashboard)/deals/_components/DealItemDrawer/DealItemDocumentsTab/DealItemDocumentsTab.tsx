import type{ DealItem } from "@/components/modules/types/deals.types"
import { useDealsDocuments } from "@/components/modules/hooks/useDeals"
import cls from './DealItemDocumentsTab.module.css'
import { formatShortDate } from "@/components/shared/lib/date/formatShortDate"
import StatusBadge from "@/components/shared/ui/StatusBadge"
import Link from "next/link"
import { DownloadIcon, ViewIcon } from "@/components/shared/ui/icons"

type Props ={
    deal: DealItem
}
export default function DealItemDocumentsTab({deal}:Props){

    const {dealsDocumentsTab} = useDealsDocuments(deal.id);
    console.log(dealsDocumentsTab.data?.documents)
    return(
        <div className={cls.documents}>
            {dealsDocumentsTab.data?.documents.length !==0 && 
            <ul className={cls.list}>
                {dealsDocumentsTab.data?.documents.map((document, docIndex)=>(
                    document.files.map((file, idx)=>(
                    <li key={idx}>
                        <span>{file.name}</span>
                        <span>{document.external_number ? `№${document.external_number}`: ''}</span>
                        <span>{document.created_at ? formatShortDate(document.created_at): ''}</span>
                        <div>
                            <StatusBadge status={document.status}/>
                        </div>
                        <div className={cls.linkBtns}>
                            <Link target="__blank" href={file.url}>
                                <ViewIcon/>
                            </Link>
                            <Link target="__blank" download href={file.url}>
                                <DownloadIcon/>
                            </Link>
                        </div>
                    </li>

                    ))
                ))}
            </ul>
            }
        </div>
    )
}