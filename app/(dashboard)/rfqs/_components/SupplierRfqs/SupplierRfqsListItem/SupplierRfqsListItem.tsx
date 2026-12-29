import { CommentIcon, FavoriteFilledIcon, FavoriteIcon, NotesIcon } from '@/components/shared/ui/icons';
import cls from './SupplierRfqsListItem.module.css'
import type { RfqsSupplierListItem } from '@/components/modules/types/rfqs.supplier.types'
import Image from 'next/image';
import { formatUniversalDate } from '@/components/shared/lib/date/formatUniversalDate';
import StatusBadge from '@/components/shared/ui/StatusBadge';
import { useDeleteDrafts, useSupplierAddFavoriteRfqsItem, useSupplierDeleteFromFavoriteRfqsItem } from '@/components/modules/hooks/useRfqs';
import { useState } from 'react';
import SnackBar from '@/components/shared/ui/SnackBar/SnackBar';

type Props = {
    rfq: RfqsSupplierListItem,
    showDrawer: (id:number)=>void
}
export default function SupplierRfqsListItem({rfq, showDrawer}:Props){
    const {addFavoriteRfqs} = useSupplierAddFavoriteRfqsItem();
    const {deleteFromFavoritesRfqs} = useSupplierDeleteFromFavoriteRfqsItem()

    const [snackBarText, setSnackBarText] = useState<string | null>(null)
    
    const handleAddFavorite = (id:number)=>{
        addFavoriteRfqs.mutate({id}, {onSuccess: ()=>setSnackBarText('Успешно добавлено в избранное')})
    }
   const handleDeleteFromFavorite = (id:number)=>{
        deleteFromFavoritesRfqs.mutate({id}, {onSuccess: ()=>setSnackBarText('Успешно удалено из избранного')})
    }

    const handleCloseSnackBar = () => setSnackBarText(null)

    return(
        <li className={cls.rfqItem} >
            <div onClick={()=>showDrawer(rfq.id)}>
                <div className={cls.rfqItemTitle}>
                    <div className={cls.rfqItemTitleContent}>
                        <div>
                            <span>{rfq.number}</span>
                            <div className={cls.logo}>
                                <div>
                                    {rfq.buyer.logo_url && <Image src={rfq.buyer.logo_url} alt
                                    ={rfq.buyer.name} width={20} height={20}/>}
                                </div>
                                <span>{rfq.buyer.name}</span>
                            </div>
                        </div>
                        <span className={cls.rfqTitle}>{rfq.title}</span>
                    </div>
                    <div className={cls.categories}>
                        {rfq.categories.map((category)=>
                        <div key={category.id}
                        >
                            {<span>{category.name}</span>}
                        </div>)}
                    </div>
                </div>
                <div className={cls.rfqItemDetails}>
                    <div className={cls.rfqItemDetail}>
                        <span>Датые приема </span>
                        <span>{formatUniversalDate(rfq.responses_until)}</span>
                    </div>
                    <div className={cls.rfqItemDetail}>
                        <span>Регион </span>
                        <span>{rfq.city}</span>
                    </div>
                    <div className={cls.rfqItemDetail}>
                        <span>Объект </span>
                        <span>{rfq.object.display_name}</span>
                    </div>
                </div>
                <div className={cls.rfqItemStatus}>
                    <StatusBadge status={rfq.status}/>
                    {rfq.actions.includes('respond') && <button className={cls.responseBtn}>Откликнутся</button>}
                    {!rfq.actions.includes('respond')  && rfq.my_response!==null  &&
                    <button className={cls.responseBtnInfo}>
                        <span>{rfq.my_response?.status.label}</span>
                        <span>{rfq.my_response?.author.short_name} {formatUniversalDate(rfq.my_response.updated_at)}</span>
                    </button>}
                </div>
            </div>
            <div className={cls.rfqItemButtons}>
                <button onClick={rfq.is_favorite==true ? () =>handleDeleteFromFavorite(rfq.id)
                    : ()=>handleAddFavorite(rfq.id)}>
                    {rfq.is_favorite == true ? <FavoriteFilledIcon /> :       <FavoriteIcon />}
                </button>
                <button>
                    <CommentIcon />
                </button>
                <button>
                    <NotesIcon />
                    {rfq.notes_count !== 0 && 
                    <span className={cls.notesCounter}>{rfq.notes_count}</span>
                    }
                </button>
            </div>
            {snackBarText !==null && <SnackBar text={snackBarText} onClose={handleCloseSnackBar}/>}
        </li>
    )
}