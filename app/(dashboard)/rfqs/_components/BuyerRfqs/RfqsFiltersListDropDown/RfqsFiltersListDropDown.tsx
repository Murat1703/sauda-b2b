import cls from './RfqsFiltersListDropDown.module.css'
import { useClickOutside } from '@/components/modules/hooks/useClickOutside'
import { Category } from '@/components/modules/types/categories.types'
import { ObjectItem } from '@/components/modules/types/objects.type'
import { useRef } from 'react'
import CategoriesTree from '../../../make-rfqs/_components/CategoriesTree'

type sortItem = {
    value: string,
    label: string
}
type Props  = {
    categories?: Category[],
    sorBylist?: sortItem[],
    objects? :ObjectItem[],
    statuses?: sortItem[],
    onClose: ()=>void,
    onSelect?: (e:React.MouseEvent<HTMLLIElement>, item:string)=>void,
    onSelectId?: (e:React.MouseEvent<HTMLLIElement>, id:number)=>void,
    onSelectCat?:  (e:React.MouseEvent<HTMLDivElement>, id:number)=>void,
}
export default function RfqsFiltersListDropDown({categories,objects,sorBylist, statuses, onSelect, onClose, onSelectId, onSelectCat}:Props){

    const ref = useRef<HTMLUListElement>(null);


    useClickOutside(ref, onClose);

    return(
        <ul className={cls.dropDownList} ref={ref}>
            {sorBylist?.map((listItem, index)=>(
                <li key={index} onClick={onSelect? (e)=>onSelect(e, listItem.value) : ()=>(console.log('er'))}>
                    {listItem.label}
                </li>
            ))}
            {statuses?.map((listItem, index)=>(
                <li key={index} onClick={onSelect? (e)=>onSelect(e, listItem.value): ()=>(console.log('er'))}>
                    {listItem.label}
                </li>
            ))}
            {objects?.map((objectItem, index)=>(
                <li key={index} onClick={onSelectId? (e)=>onSelectId(e, objectItem.id): ()=>(console.log('er'))}>
                    {objectItem.display_name}
                </li>
            ))}
            {categories?.map((cat, index)=>(
                <div key={index} onClick={onSelectCat? (e)=>onSelectCat(e, cat.id): ()=>(console.log('er'))}>
                    {cat.name}
                    {cat.children.map((child)=>(
                        <div key={child.id} onClick={onSelectCat? (e)=>onSelectCat(e, child.id): ()=>(console.log('er'))}>{child.name}</div>
                    ))}
                </div>
            ))}
            
        </ul>
    )
}