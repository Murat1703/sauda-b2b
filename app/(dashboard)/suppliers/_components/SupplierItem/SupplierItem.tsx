'use client'
import cls from './SupplierItem.module.css'
import type { Supplier } from '../../suppliers.types'
import { FavoriteFilledIcon, FavoriteIcon, NoteBookIcon, ShowMoreIcon, StarIcon } from '@/components/shared/ui/icons'
import Image from 'next/image'
import CategoryBadge from '@/components/shared/ui/CategoryBadge'
import { useState } from 'react';
import { suppliersApi } from '@/api/suppliers.api'
import { useSuppliers } from '@/components/modules/hooks/useSuppliers'
import { useFavoriteSuppliers, useToggleFavorite } from '@/components/modules/hooks/useFavoritesSuppliers'


type suppplierItemProps = {
    item: Supplier
}

export default function SupplierItem({item}: suppplierItemProps){
    
    const favorite = useFavoriteSuppliers(item.id, item.is_favorite)
    return(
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
                    <div className={cls.supplierInfoCompany}>
                        <span>{item.number}</span>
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
                <button onClick={favorite.toggleFavorite} >
                    {favorite.isFavorite ? 
                        <FavoriteFilledIcon /> 
                        : <FavoriteIcon />
                    }
                </button>
                <button>
                    <NoteBookIcon />
                </button>
                <button>
                    <ShowMoreIcon />
                </button>
            </div>
        </div>
    )
}