import Drawer from "@/components/shared/ui/Drawer";
import cls from './DocumentDrawer.module.css'
import Title from "@/components/shared/ui/Title";
import { CloseIcon, CommentIcon, DownloadIcon, FavoriteIcon, HistoryIcon, ShowMoreIcon, StarIcon, ViewIcon } from "@/components/shared/ui/icons";
import Image from "next/image";
import { useDocumentItem } from "@/components/modules/hooks/useDocuments";
import { formatDateTime } from "@/components/shared/lib/date/formatDateTime";
import Link from "next/link";

type Props = {
    id: number,
    onClose: ()=>void
}
export default function DocumentDrawer({id, onClose}:Props){

    const {documentItem} = useDocumentItem(id);

    if (documentItem.isLoading) return <span>Загрузка...</span>
    if (documentItem.isError) return <span>{documentItem.error.message}</span>
    if (!documentItem.data) return

    console.log(documentItem.data)
    return(
        <Drawer onClose={onClose}>
            <div className={cls.title}>
                <Title as="h3" size="lg">
                    Документ {}
                </Title>
                <button onClick={onClose}>
                    <CloseIcon />
                </button>
            </div>
            <div className={cls.content}>
                <div>
                    <Title as="h4" size="md">
                        Данные по документу {documentItem.data.document.number}
                    </Title>
                    <div className={cls.info}>
                        <span>Поставщик</span>
                        <div className={cls.supplier}>
                            <div className={cls.left}>
                                <div className={cls.logoWrapper}>
                                    <Image 
                                        src={'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLViwyjd6O4uNLyxx0Ss9rL4eUnymhevVfzIghON7HR7rk-YOvKubNEv0&s=10'}
                                        width={32}
                                        height={32}
                                        alt='logo'
                                    />
                                </div>
                                <div className={cls.supplierName}>
                                    <span>{documentItem.data.document.counterparty.name}</span>
                                    <div className={cls.rating}>
                                        <StarIcon />
                                        <span>Ретинг</span>
                                        <span>{documentItem.data.document.counterparty.rating ?? 'Не указан'}</span>
                                    </div>
                                </div>
                            </div>
                            <div className={cls.right}>
                                <button>
                                    <FavoriteIcon />
                                </button>
                                <button>
                                    <ShowMoreIcon />
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className={cls.detailsContent}>
                        <span>Данные документа</span>
                        <ul>
                            <li>
                                <span>ID документа</span>
                                <span>{documentItem.data.document.number}</span>
                            </li>
                            <li>
                                <span>Тип документа</span>
                                <span>{documentItem.data.document.type.label}</span>
                            </li>
                            <li>
                                <span>Создано</span>
                                <span>{formatDateTime(documentItem.data.document.created_at)}</span>
                            </li>
                            {documentItem.data.document.delivery && 
                            <li>
                                <span>ID поставки</span>
                                <span>{documentItem.data.document.delivery.number}</span>
                            </li>}
                            <li>
                                <span>ID сделки</span>
                                <span>{documentItem.data.document.deal.number}</span>
                            </li>
                            <li>
                                <span>ID заявки</span>
                                <span>{documentItem.data.document.rfq.number}</span>
                            </li>
                            <li>
                                <span>Город, регион</span>
                                <span>{documentItem.data.document.counterparty.city}</span>
                            </li>
                            <li>
                                <span>Объект</span>
                                <span>{documentItem.data.document.object.display_name}</span>
                            </li>
                            <li>
                                <span>Уточнение</span>
                                <span>{documentItem.data.document.object_note}</span>
                            </li>
                            <li>
                                <span>Ответственный по сделке</span>
                                <span>{documentItem.data.document.responsible.short_name}({documentItem.data.document.responsible.role_label})</span>
                            </li>
                            {documentItem.data.document.accepted_by && 
                            <li>
                                <span>Приемку осуществил</span>
                                <span>{documentItem.data.document.accepted_by.short_name}({documentItem.data.document.responsible.role_label})</span>
                            </li>
                            }
                        </ul>
                    </div>
                </div>
            </div>
            {id}
            <div className={cls.footer}>
                {documentItem.data.document.files.length!==0 && 
                <>
                <Link href={documentItem.data.document.files[0].url} target="_blank">
                    <ViewIcon />
                    <span>Посмотреть</span>
                </Link>
                <Link href={documentItem.data.document.files[0].url} target="_blank" download={true}>
                    <DownloadIcon/>
                    <span>Скачать</span>
                </Link>
                </>
                }
                <button>
                    <CommentIcon />
                    <span>Комментировать</span>
                </button>
                <button>
                    <HistoryIcon />
                    <span>Журнал событий</span>
                </button>
            </div>
        </Drawer>
    )
}