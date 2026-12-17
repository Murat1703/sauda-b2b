'use client'

import cls from './FilterTagsCategories.module.css'
import type { Category} from '@/components/modules/types/categories.types'
import {useClickOutside} from '@/components/modules/hooks/useClickOutside';
import {useRef} from 'react';


type props = {
    categoriesList: Category[], 
    addCategory: (id: number) => void,
    onClose: () => void
} 

export default function FilterTagsCategories ({categoriesList, addCategory, onClose}:props){
    const ref = useRef<HTMLUListElement>(null); 
    useClickOutside(ref, onClose);

    return(
        <div className={cls.filterTagsCategoriesWrapper}>
            <ul className={cls.filterTagsCategories} ref={ref}>
                {categoriesList.map((category) => (
                    <li key={category.id} className={cls.category} onClick={()=>addCategory(category.id)}>
                        {category.name}
                    </li>
                ))}
            </ul>

        </div>
    )
}