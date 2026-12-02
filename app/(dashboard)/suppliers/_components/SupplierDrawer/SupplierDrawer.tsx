import Title from '@/components/shared/ui/Title';
import type{ SupplierInfo } from '../../suppliers.types';
import cls from './SupplierDrawer.module.css'
import { useSupplier } from '@/components/modules/hooks/useSupplier';
import Image from 'next/image';
import { CloseIcon, FavoriteFilledIcon, FavoriteIcon, MessageIcon, MoreIcon, NoteBookIcon } from '@/components/shared/ui/icons';
import SupplierDrawerContent from './SupplierDrawerContent';
import Button from '@/components/shared/ui/Button';
import { useSupplierFavorite } from '@/components/modules/hooks/useFavoritesSuppliers';

type drawerProps = {
    onClose: ()=> void, 
    id:number
}


export default function SupplierDrawer({ onClose, id }: drawerProps){
    const{
        data, isLoading, error
    } = useSupplier(id)

    const {toggleFavorite} = useSupplierFavorite()

    if (isLoading) return 
    if (error) return <span>{error?.message}</span>

    console.log('SupplierDrawer data', data)

    const handleFavorite = () => {
        toggleFavorite.mutate({
            id: data.supplier.id,
            isFavorite: data.supplier.is_favorite,
        });
    };
    return(
        <div className={cls.supplierDrawerWrapper} onClick={onClose}>
            <div className={cls.suppplierDrawerInner}>
                <div className={cls.supplierDrawerInfo} onClick={(e)=>e.stopPropagation()}>
                    <div className={cls.supplierDrawerHeader}>
                        <div className={cls.titleBlock}>
                            <div className={cls.titleImgWrapper}>
                                <Image src={data.supplier.logo_url ?? 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkncHLDH1oKS7ZmN9J36R8qrH196BYt5kDbDrjqExeJAlW-1JzwJc-Ivo&s=10'} width={32} height={32} alt={data?.supplier.name}/>
                            </div>
                            <Title as='h3' size='lg'>
                                {data?.supplier.name}
                            </Title>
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
                            {data?.supplier.is_favorite == true ?
                            <FavoriteFilledIcon/> :<FavoriteIcon />}
                            
                            <span>
                                {data?.supplier.is_favorite == true ?
                                'В избранном': 'В избранное'}
                            </span>
                        </Button>
                        <Button className={cls.supplierDrawerFooterBtn}>
                            <NoteBookIcon />
                            <span>Мои заметки</span>
                        </Button>
                        <Button className={`${cls.moreIcon}`}>
                            <MoreIcon />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}