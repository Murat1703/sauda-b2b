import { useDrawer } from '@/components/modules/hooks/useDrawer'
import cls from './DocumentsList.module.css'
import type { DocumentsItem } from '@/components/modules/types/documents.types'
import { formatDateTime } from '@/components/shared/lib/date/formatDateTime'
import { DownloadIcon, ShowMoreIcon, ViewIcon } from '@/components/shared/ui/icons'
import Link from 'next/link'
import DocumentDrawer from '../DocumentDrawer'

type Props = {
    docs: DocumentsItem[]
}
export default function DocumentsList({docs}:Props){

    const drawer = useDrawer();
    console.log('DOCs  = ', docs)
    return(
        <>
        <div className={cls.documentsList}>
            <table className={cls.table}>
                <thead>
                    <tr>
                        <th>
                            ID
                        </th>
                        <th>
                            Создано
                        </th>
                        <th>
                            Тип документа
                        </th>
                        <th>
                            Поставщик
                        </th>
                        <th>
                            Сделка
                        </th>
                        <th>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {docs.map((document)=>(
                        <tr key={document.number} onClick={()=>drawer.open(document.id)}>
                            <td>{document.number}</td>
                            <td>{formatDateTime(document.created_at)}</td>
                            <td>{document.type.label}</td>
                            <td>{document.counterparty.name}</td>
                            <td>{document.deal.number}</td>
                            <td>
                                <div className={cls.actionButtons}>
                                    <button >
                                        <ViewIcon/>
                                    </button>
                                    <button>
                                        <DownloadIcon/>
                                    </button>
                                    <button>
                                        <ShowMoreIcon />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        {drawer.id!==null 
        && 
        <DocumentDrawer 
            id={drawer.id} 
            onClose={()=>drawer.close()}
        />
        }
        </>
    )
}