import { ObjectItem } from '@/components/modules/types/objects.type'
import cls from './ObjectsList.module.css'
import StatusBadge from '@/components/shared/ui/StatusBadge'
import { EditIcon, HistoryIcon, UsersIcon } from '@/components/shared/ui/icons'
import { useState } from 'react'
import ObjectItemModal from '../ObjectItemModal'
import ObjectItemMembersModal from '../ObjectItemMembersModal'

type ObjectType = {
    value: string, 
    label: string
}
type Props = {
    types: ObjectType[],
    objects: ObjectItem[]
}
export default function ObjectsList({types, objects}:Props){
    
    const [selectedObject, setSelectedObject] = useState<ObjectItem | null>(null)
    const [showModal, setShowModal] = useState(false);

    const [showMembersModal, setShowMembersModal] = useState(false)

    const handleShowModal = (object:ObjectItem) =>{
        setShowModal(true)
        setSelectedObject(object)        
    }
    const handleCloseModal = () =>{
        setShowModal(false)
    }

    const handleShowMembersModal = (object:ObjectItem) => {
        setSelectedObject(object)
        setShowMembersModal(true)    
    }
    const handleCloseMembersModal = () =>{
        setShowMembersModal(false)    
    }

    return(
        <>
        <div className={cls.objectsList}>
            <table className={cls.table}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Тип</th>
                        <th>Наименование</th>
                        <th>Расположение</th>
                        <th>Статус</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {objects.map((object)=>(
                        <tr key={object.number}>
                            <td>
                                {object.number}
                            </td>
                            <td>
                                {object.type_label}
                            </td>
                            <td>
                                {object.name}
                            </td>
                            <td>
                                <div className={cls.addressInfo}>
                                    <span>{object.city}</span>
                                    <span>{object.address}</span>
                                </div>                               
                            </td>
                            <td>
                                <StatusBadge status={object.status}/>
                            </td>
                            <td>
                                <div className={cls.objectButtons}>
                                    <button onClick={()=>handleShowMembersModal(object)}>
                                        <UsersIcon/>
                                    </button>
                                    <button>
                                        <HistoryIcon/>
                                    </button>
                                    <button 
                                        onClick={()=>handleShowModal(object)}
                                    >
                                        <EditIcon/>
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        {(showModal && selectedObject) && <ObjectItemModal types={types} objectItem={selectedObject} onClose={handleCloseModal}/>}
        {(showMembersModal && selectedObject) && <ObjectItemMembersModal object={selectedObject} onClose={handleCloseMembersModal}/>}
        </>
    )
}