import { useClickOutside } from '@/components/modules/hooks/useClickOutside';
import cls from './DropDownMenu.module.css'
import { Fragment, useRef } from 'react'
import { Category } from '@/components/modules/types/responses.types';
import { ObjectItem } from '@/components/modules/types/objects.type';

type rfqReject = {
    id:number, 
    context: string,
    name: string
}
type searchBy = {
    value: string, 
    label: string
}
type Props ={
    categories?: Category[],
    selectCategory?: (id:number)=>void, 
    onClose: ()=>void,
    searchBy?: searchBy[],
    selectSearchBy?: (label:string)=>void,
    sortByList?: searchBy[],
    setSortBy?: (item:string)=>void, 
    statuses?: searchBy[],
    setStatus?: (label:string)=>void,
    objects?: ObjectItem[],
    selectObjectId?: (id:number)=>void,
    rfq_rejects?: rfqReject[],
    setRejectItem?: (value:string)=>void
}
export default function DropDownMenu({rfq_rejects, objects, selectObjectId, statuses, setStatus, sortByList, setSortBy, searchBy, selectSearchBy, categories, onClose, selectCategory, setRejectItem}:Props){

    const dropDownRef = useRef<HTMLUListElement>(null);
    useClickOutside(dropDownRef, onClose);

    return(
        <ul className={cls.list} ref={dropDownRef}>            
            {categories && categories?.map((item)=>(
                <Fragment key={item.id} >
                    <li key={item.id} onClick={(e)=>{e.stopPropagation();selectCategory?.(item.id); onClose()}}>{item.name}</li>
                    {item.children && 
                        item.children.map((childItem)=>(
                            <li key={childItem.id} onClick={(e)=>{e.stopPropagation();selectCategory?.(childItem.id); onClose()}}>
                                {childItem.name}
                            </li>

                        ))
                    }
                </Fragment>
            ))}
            {searchBy && searchBy.map((item, index)=>(
                <li key={index} onClick={(e)=>{e.stopPropagation();selectSearchBy?.(item.value); onClose()}}>{item.label}</li>
            ))}
            {sortByList && sortByList.map((item, index)=>(
                <li key={index} onClick={(e)=>{e.stopPropagation();setSortBy?.(item.value); onClose()}}>{item.label}</li>
            ))}
            {statuses && statuses.map((item, index)=>(
                <li key={index} onClick={(e)=>{e.stopPropagation();setStatus?.(item.value); onClose()}}>{item.label}</li>
            ))}
            {objects && objects.map((object)=>(
                <li key={object.id} onClick={(e)=>{e.stopPropagation();selectObjectId?.(object.id)}}>
                    {object.name}
                </li>
            ))}
            {rfq_rejects && rfq_rejects.map((reject)=>(
                <li key={reject.id} onClick={(e)=>{e.stopPropagation();setRejectItem?.(reject.name)}}>
                    {reject.name}
                </li>
            ))}
        </ul>
    )
}