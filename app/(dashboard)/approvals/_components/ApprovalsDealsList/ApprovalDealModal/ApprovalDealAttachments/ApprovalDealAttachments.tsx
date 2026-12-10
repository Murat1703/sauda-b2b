import type{ DealItem } from '@/components/modules/types/deals.types'
import cls from './ApprovalDealAttachments.module.css'
import Title from '@/components/shared/ui/Title'
import { ChevronDropDownIcon, DownloadIcon, ViewIcon } from '@/components/shared/ui/icons'
import Link from 'next/link'

type Props ={
    deal: DealItem
}

export default function ApprovalDealAttachments({deal}:Props){
    return(
        <div className={cls.attachmentsList}>
            <div className={cls.buyerAttachments}>
                <div className={cls.titleBlock}>
                    <Title as="h3" size='md'>
                        Техническая документация и вложения (от закупщика)
                    </Title>
                    <button>
                        <ChevronDropDownIcon />
                    </button>
                </div>
                <ul className={cls.list}>
                    {deal.buyer_attachments.map((item, index)=>(
                        <li key={index}>
                            <span>{item.name}</span>
                            <div className={cls.linkBtns}>
                                <Link href={item.url} target="_blank">
                                    <ViewIcon />
                                </Link>
                                <Link href={item.url} target="_blank" download>
                                    <DownloadIcon />
                                </Link>
                            </div>
                        </li>
                    ))}
                    {deal.buyer_attachments.length == 0 && <span>Нету данных</span>}
                </ul>
            </div>
            <div className={cls.supplierAttachments}>
                <div className={cls.titleBlock}>
                    <Title as="h3" size='md'>
                        Вложения (от поставщика)
                    </Title>
                    <button>
                        <ChevronDropDownIcon />
                    </button>
                </div>
                <ul className={cls.list}>
                    {deal.supplier_attachments.map((item, index)=>(
                        <li key={index}>
                            <span>{item.name}</span>
                            <div className={cls.linkBtns}>
                                <Link href={item.url} target="_blank">
                                    <ViewIcon />
                                </Link>
                                <Link href={item.url} target="_blank" download>
                                    <DownloadIcon />
                                </Link>
                            </div>
                        </li>
                    ))}
                    {deal.supplier_attachments.length == 0 && <span>Нету данных</span>}
                </ul>
            </div>
        </div>
    )
}