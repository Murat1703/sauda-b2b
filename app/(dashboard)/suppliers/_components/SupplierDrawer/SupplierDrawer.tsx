import Title from '@/components/shared/ui/Title';
import cls from './SupplierDrawer.module.css'
import Image from 'next/image';
import { CloseIcon, FavoriteFilledIcon, FavoriteIcon, MessageIcon, MoreIcon, NoteBookIcon } from '@/components/shared/ui/icons';
import SupplierDrawerContent from './SupplierDrawerContent';
import Button from '@/components/shared/ui/Button';
import { useSupplierFavorite } from '@/components/modules/hooks/useFavoritesSuppliers';
import { useSuppliers } from '@/components/modules/hooks/useSuppliers';
import { useState } from 'react';
import SupplierBlackListModal from './SupplierBlackListModal';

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
    } = useSuppliers({},id);

    const [showBlackListModal, setShowBlackListModal] = useState(false)


    const {toggleFavorite} = useSupplierFavorite()

    if (isLoading) return 
    if (error) return <span>{error?.message}</span>


    const isFavorite = toggleFavorite.isPending
        ? !toggleFavorite.variables.isFavorite
        : data.supplier.is_favorite;

    const handleFavorite = () => {
        toggleFavorite.mutate({
            id: data.supplier.id,
            isFavorite: data.supplier.is_favorite,
        });
    };


    const handleOpenModalBlackList = () => {
        setShowBlackListModal(true)
    }
    const handleCloseModalBlackList = () => {
        setShowBlackListModal(false)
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
                        <Button className={cls.supplierDrawerFooterBtn}>
                            <MessageIcon />
                            <span>Написать</span>
                        </Button>
                        <Button className={cls.supplierDrawerFooterBtn} onClick={handleFavorite}>
                            {isFavorite ?
                            <FavoriteFilledIcon/> :<FavoriteIcon />}                            
                            <span>
                                {isFavorite ?
                                'В избранном': 'В избранное'}
                            </span>
                        </Button>
                        <Button className={cls.supplierDrawerFooterBtn}>
                            <NoteBookIcon />
                            {data.supplier.notes_count !== 0 &&  <span className={cls.notesCounter}>{data.supplier.notes_count}</span>}
                            <span>Мои заметки</span>
                        </Button>
                        <Button className={`${cls.moreIcon}`} onClick={handleOpenModalBlackList}>
                            <MoreIcon />
                        </Button>
                    </div>
                </div>
            </div>
            {showBlackListModal && <SupplierBlackListModal supplier={data?.supplier} onClose={handleCloseModalBlackList}/>}
        </div>
    )
}