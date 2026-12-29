import { useClickOutside } from '@/components/modules/hooks/useClickOutside';
import cls from './DropDownMenu.module.css'
import { useRef } from 'react'
import { Category } from '@/components/modules/types/responses.types';


type Props ={
    categories?: Category[],
    selectCategory: (id:number)=>void, 
    // list: [], 
    onClose: ()=>void
}
export default function DropDownMenu({categories, onClose, selectCategory}:Props){

    const dropDownRef = useRef<HTMLUListElement>(null);
    useClickOutside(dropDownRef, onClose);

    return(
        <ul className={cls.list} ref={dropDownRef}>            
            {categories && categories?.map((item, index)=>(
                <li key={item.id} onClick={(e)=>{e.stopPropagation();selectCategory(item.id); onClose()}}>{item.name}</li>
            ))}
        </ul>
    )
}