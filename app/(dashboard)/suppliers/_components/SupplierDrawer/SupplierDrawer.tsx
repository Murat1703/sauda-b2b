import Title from '@/components/shared/ui/Title';
import cls from './SupplierDrawer.module.css'
import Image from 'next/image';
import { CancelIcon, CloseIcon, FavoriteFilledIcon, FavoriteIcon, MessageIcon, MoreIcon, NoteBookIcon } from '@/components/shared/ui/icons';
import SupplierDrawerContent from './SupplierDrawerContent';
import { useSupplierFavorite } from '@/components/modules/hooks/useFavoritesSuppliers';
import { useSupplierDeleteFromBlackList, useSupplierItem, useSuppliers } from '@/components/modules/hooks/useSuppliers';
import { useState } from 'react';
import SupplierBlackListModal from './SupplierBlackListModal';
import SupplierDrawerActionsModal from './SupplierDrawerActionsModal';

type drawerProps = {
    onClose: ()=> void, 
    id:number
}


export default function SupplierDrawer({ onClose, id }: drawerProps){

    const {
        supplier: {
            data,
            isLoading,
            error
        }
    } = useSupplierItem(id);

    const [showBlackListModal, setShowBlackListModal] = useState(false);
    const [showActionsModal, setShowActionsModal] = useState(false)

    const {toggleFavorite} = useSupplierFavorite()
    const {deleteFromBlackList} = useSupplierDeleteFromBlackList(id);

    if (isLoading) return 
    if (error) return <span>{error?.message}</span>
    if(!data) return


    const isFavorite = toggleFavorite.isPending
        ? !toggleFavorite.variables.isFavorite
        : data.supplier.is_favorite;

    const handleFavorite = () => {
        toggleFavorite.mutate({
            id: data.supplier.id,
            isFavorite: data.supplier.is_favorite,
        });
    };

    const handleDeleteFromBlacklist= (id:number) =>{
        deleteFromBlackList.mutate({id},
            {onSuccess: () =>console.log('success')}
        )
    }


    const handleOpenModalBlackList = () => {
        setShowBlackListModal(true)
    }
    const handleCloseModalBlackList = () => {
        setShowBlackListModal(false)
    }
    const handleOpenActionsModal = () =>{
        setShowActionsModal(true)
    }
    const handleCloseActionsModal = () =>{
        setShowActionsModal(false)
    }
    console.log('data drawer', data)

    return(
        <div className={cls.supplierDrawerWrapper} onClick={onClose}>
            <div className={cls.suppplierDrawerInner}>
                <div className={cls.supplierDrawerInfo} onClick={(e)=>e.stopPropagation()}>
                    <div className={cls.supplierDrawerHeader}>
                        <div className={cls.titleBlock}>
                            <div className={cls.titleImgWrapper}>
                                <Image 
                                    src={data.supplier.logo_url ?? 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkncHLDH1oKS7ZmN9J36R8qrH196BYt5kDbDrjqExeJAlW-1JzwJc-Ivo&s=10'} 
                                    width={32} 
                                    height={32} 
                                    alt={data?.supplier.name}
                                />
                            </div>
                            <div className={cls.titleTextWrapper}>
                                <Title as='h3' size='lg'>
                                    {data?.supplier.name}
                                </Title>
                                {data?.supplier.is_favorite && <span className={cls.favorite}>В избранном</span>}
                                {data?.supplier.is_blacklisted && <span className={cls.blackList}>В черном списке</span>}

                            </div>
                        </div>
                        <button onClick={onClose}>
                            <CloseIcon />
                        </button>
                    </div>
                    <SupplierDrawerContent id={id} data={data.supplier}/>
                    <div className={cls.supplierDrawerFooter}>
                        <button className={cls.supplierDrawerFooterBtn}>
                            <MessageIcon />
                            <span>Написать</span>
                        </button>
                        {data.supplier.is_blacklisted && 
                        <button onClick={()=>handleDeleteFromBlacklist(id)}>
                            <CancelIcon />
                            <span>Убрать из ЧС</span>
                        </button>}
                        {!data.supplier.is_blacklisted && 
                        <button className={cls.supplierDrawerFooterBtn} onClick={handleFavorite} disabled={data.supplier.is_blacklisted}>
                            {isFavorite ?
                            <FavoriteFilledIcon/> :<FavoriteIcon />}                            
                            <span>
                                {isFavorite ?
                                'В избранном': 'В избранное'}
                            </span>
                        </button>}
                        <button className={cls.supplierDrawerFooterBtn}>
                            <NoteBookIcon />
                            {data.supplier.notes_count !== 0 &&  <span className={cls.notesCounter}>{data.supplier.notes_count}</span>}
                            <span>Мои заметки</span>
                        </button>
                        <button className={`${cls.moreIcon}`} onClick={handleOpenActionsModal}>
                            {showActionsModal && <SupplierDrawerActionsModal onClose={handleCloseActionsModal} setShowBlackListModal={handleOpenModalBlackList}/>}
                            <MoreIcon />
                        </button>
                    </div>
                </div>
            </div>
            {showBlackListModal && <SupplierBlackListModal supplier={data.supplier} onClose={handleCloseModalBlackList}/>}
        </div>
    )
}