import Title from '@/components/shared/ui/Title'
import cls from './ApprovalModalAttachments.module.css'
import { ChevronDropDownIcon, DownloadIcon, ViewIcon } from '@/components/shared/ui/icons'
import { RfqsItem } from '@/components/modules/types/rfqs.types'
import Link from 'next/link'


type Props ={
    rfq: RfqsItem
}
export default function ApprovalModalAttachments({rfq}:Props){
    return(
        <div className={cls.attachments}>
            <div className={cls.title}>
                <Title as='h3' size='md'>
                    Техническая документация и вложения
                </Title>
                <button>
                    <ChevronDropDownIcon />
                </button>
            </div>
            <ul className={cls.content}>
                {rfq.attachments.map((item, index)=>(
                    <li key={index}>
                        <span>{item.name}</span>
                        <div className={cls.buttons}>
                            <Link href={item.url} target='__blank'>
                                <ViewIcon />
                            </Link>
                            <Link href={item.url} target='__blank'>
                                <DownloadIcon />
                            </Link>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}