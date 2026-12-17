import { ObjectItem } from "@/components/modules/types/objects.type"
import cls from './AddRfqsObjectsList.module.css'
import { useClickOutside } from "@/components/modules/hooks/useClickOutside"
import { useRef } from "react"

type Props = {
    objects: ObjectItem[],
    onClose: ()=>void,
    setSelect: (value:ObjectItem)=>void
}
export default function AddRfqsObjectsList({setSelect,onClose,objects}:Props){

    const ref = useRef<HTMLUListElement>(null);

    useClickOutside(ref, onClose);


    return(
        <ul className={cls.list} ref={ref}>
            {objects.map((item)=>(
                <li key={item.id} onClick={()=>setSelect(item)}>{item.name}</li>
            ))}
        </ul>
    )
}