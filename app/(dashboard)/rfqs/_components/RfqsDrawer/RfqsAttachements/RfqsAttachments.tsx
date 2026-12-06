import Title from "@/components/shared/ui/Title";
import RfqsDrawerItem from "../RfqsDrawerItem";
import cls from './RfqsAttachments.module.css'
import type { RfqsItem } from "@/components/modules/types/rfqs.types";
import { ChevronDropDownIcon, DownloadIcon, ViewIcon } from "@/components/shared/ui/icons";
import Link from "next/link";


type Props = {
    rfq: RfqsItem
}
export default function RfqsAttachments({rfq}:Props){
    return(
        <RfqsDrawerItem>
            <div className={cls.titleBlock}>
                <Title as="h3" size="md">
                    Техническая документация и вложения
                </Title>
                <button>
                    <ChevronDropDownIcon />
                </button>
            </div>
            {rfq.attachments.length > 0 && 
                <ul className={cls.attachmentsList}>
                    {rfq.attachments.map((item)=>
                    <li key={item.id}>
                        <span>{item.name}</span>
                        <div className={cls.downloadButtons}>
                            <Link href={item.url} target="_blank">
                                <ViewIcon />
                            </Link>
                            <Link href={item.url} download={item.name}>
                                <DownloadIcon/>
                            </Link>
                        </div>
                    </li>
                    )}
                </ul>
            }
        </RfqsDrawerItem>
    )
}