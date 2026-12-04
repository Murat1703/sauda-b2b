'use client'
import cls from './SupplierItem.module.css'
import type { Supplier } from '../../suppliers.types'
import { FavoriteFilledIcon, FavoriteIcon, NoteBookIcon, ShowMoreIcon, StarIcon } from '@/components/shared/ui/icons'
import Image from 'next/image'
import CategoryBadge from '@/components/shared/ui/CategoryBadge'
import SupplierDrawer from '../SupplierDrawer/SupplierDrawer'
import { useDrawer } from '@/components/modules/hooks/useDrawer'
import { useSuppliers } from '@/components/modules/hooks/useSuppliers'
import { useSupplierFavorite } from '@/components/modules/hooks/useFavoritesSuppliers'

type suppplierItemProps = {
    item: Supplier
}

export default function SupplierItem({item}: suppplierItemProps){
    const {toggleFavorite} = useSupplierFavorite()

    const handleToOpenDrawer = (id:number) =>{
        drawer.open(id)
    }

    const handleToCloseDrawer = () => {
        drawer.close();
    };

    const drawer = useDrawer();

    const isFavorite = toggleFavorite.isPending
        ? !toggleFavorite.variables.isFavorite
        : item.is_favorite;

    const handleFavorite = () => {
        toggleFavorite.mutate({
            id: item.id,
            isFavorite: item.is_favorite,
        });
    };
    return(
        <>
        <div className={cls.supplierItem}>
            <div className={cls.supplierInfo}>
                <div className={cls.supplierInfoTitle}>
                    <div className={cls.supplierInfoLogo}>
                        <Image 
                            src={item.logo_url ?? 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkncHLDH1oKS7ZmN9J36R8qrH196BYt5kDbDrjqExeJAlW-1JzwJc-Ivo&s=10'}
                            width={100}
                            height={100}
                            alt={item.name}
                        />
                    </div>
                    <div className={`${cls.supplierInfoCompany} ${item.is_blacklisted ? cls.blackListInfo : ''}`}>
                        <div>
                            <span>{item.number}</span>
                            {item.is_favorite && <span className={cls.favorite}>В избранном</span>}
                            {item.is_blacklisted && <span className={cls.blackList}>В черном списке</span>}

                        </div>
                        <span>{item.name}</span>
                        <div className={cls.itemRating}>
                            <div className={cls.ratingContent}>
                                <StarIcon />
                                <span>{item.rating ? item.rating : 'Без рейтинга'}</span>
                            </div>
                            <div className={cls.itemDeliveryRegions}>{item.delivery_regions.map((item, index)=>(<span key={index}>{item}</span>))}</div>
                        </div>
                    </div>
                </div>
                <div className={cls.supplierInfoCategories}>
                    {item.categories.map((category, index)=>
                        <CategoryBadge category={category.name} key={index}/>
                    )}
                </div>
            </div>
            <div className={cls.supplierItemActions}>
                <button     
                    onClick={handleFavorite}
                    disabled={toggleFavorite.isPending}
                >
                    {isFavorite
                    ?<FavoriteFilledIcon />
                    :<FavoriteIcon />}
                </button>
                <button>
                    <NoteBookIcon />
                </button>
                <button onClick={()=>handleToOpenDrawer(item.id)}>
                    <ShowMoreIcon />
                </button>
            </div>
        </div>
        {(drawer.id === item.id) && <SupplierDrawer onClose={handleToCloseDrawer} id={item.id}/>
}
        </>
    )
}