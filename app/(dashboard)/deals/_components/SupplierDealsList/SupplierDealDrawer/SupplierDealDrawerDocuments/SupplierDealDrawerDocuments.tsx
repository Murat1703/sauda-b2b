import { useSupplierDealItemDocuments } from '@/components/modules/hooks/useDeals'
import cls from './SupplierDealDrawerDocuments.module.css'
import { formatUniversalDate } from '@/components/shared/lib/date/formatUniversalDate';
import StatusBadge from '@/components/shared/ui/StatusBadge';
import Link from 'next/link';
import { DownloadIcon, ViewIcon } from '@/components/shared/ui/icons';


type Props = {
    id:number
}
export default function SupplierDealDrawerDocuments({id}:Props){

    const {documents} = useSupplierDealItemDocuments(id);
    
    if (documents.isLoading) return <span>Загрузка...</span>
    if (documents.isError) return <span>{documents.error.message}</span>
    if (!documents.data) return 

    console.log(documents.data)

    return(
        <ul className={cls.documentsList}>
            {documents.data.documents.map((document)=>(
                <li key={document.id}>
                    <span>{document.type.label} </span>
                    <span>{document.external_number}</span>
                    <span>{formatUniversalDate(document.issued_at)}</span>
                    <div>
                        <StatusBadge status={document.status}/>
                    </div>
                    <div className={cls.documentLinks}>
                        <button>
                            <ViewIcon />
                        </button>
                        <button>
                            <DownloadIcon />
                        </button>
                    </div>
                </li>
            ))}
        </ul>
    )
}