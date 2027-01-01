import cls from './RfqsListItem.module.css'
import StatusBadge from '@/components/shared/ui/StatusBadge'
import { EditIcon, MoreIcon } from '@/components/shared/ui/icons'
import type { RfqsItem } from '@/components/modules/types/rfqs.types'
import Link from 'next/link'


type Props = {
    showDeleteDraftModal: (id:number)=>void;
    rfq: RfqsItem
}
export default function RfqDraftActions({showDeleteDraftModal, rfq}: Props){
    return(
        <div className={cls.draftActions}>
            <div className={cls.closedTop}>
                <StatusBadge status={rfq.status}/>
            </div>
            <div className={cls.draftButtons}>
                <Link href={`/rfqs/edit-rfqs/?id=${rfq.id}`}>
                    <EditIcon />
                    <span>Редактировать</span>
                </Link>
                <button onClick={()=>showDeleteDraftModal(rfq.id)}>
                    <MoreIcon />
                </button>
            </div>
        </div>

    )
}