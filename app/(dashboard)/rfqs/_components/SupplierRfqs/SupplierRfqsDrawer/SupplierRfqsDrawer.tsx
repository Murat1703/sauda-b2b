import Drawer from "@/components/shared/ui/Drawer"
import cls from './SupplierRfqsDrawer.module.css'
import { CloseIcon, FavoriteIcon, MessageIcon, MoreIcon } from "@/components/shared/ui/icons"
import { useRfqsItem, useSupplierRfqsItem } from "@/components/modules/hooks/useRfqs"
import Title from "@/components/shared/ui/Title"
import Image from "next/image"
import NoteIcon from "@/components/shared/ui/icons/NotesIcon"

type Props = {
    id: number, 
    onClose: ()=>void
}
export default function SupplierRfqsDrawer({id, onClose}:Props){

    const {rfqsItem} = useSupplierRfqsItem(id)

    if (rfqsItem.isLoading) return <span>Загрузка...</span>
    if (rfqsItem.isError) return <span>{rfqsItem.error.message}</span>
    if (!rfqsItem.data) return

    console.log(rfqsItem.data)
    return(
        <Drawer onClose={onClose}>
            <div className={cls.drawerContent}>
                <div className={cls.title}>
                    <div className={cls.titleInfo}>
                        <div className={cls.logo}>
                            {rfqsItem.data.rfq.buyer.logo_url && <Image src={rfqsItem.data.rfq.buyer.logo_url}width={32} height={32} alt={rfqsItem.data.rfq.buyer.name}/>}
                        </div>
                        <Title as="h3" size="lg">
                            {rfqsItem.data.rfq.title}
                        </Title>
                    </div>
                    <button onClick={onClose}>
                        <CloseIcon />
                    </button>
                </div>
                <div className={cls.content}></div>
                <div className={cls.footer}>
                    <button>Откликнутся</button>
                    <button>
                        <NoteIcon />
                        <span>Заметка</span>
                    </button>
                    <button>
                        <MessageIcon />
                        <span>Чат с закупщиком</span>
                    </button>
                    <button>
                        <FavoriteIcon />
                    </button>
                    <button>
                        <MoreIcon />
                    </button>
                </div>
            </div>
        </Drawer>
    )
}