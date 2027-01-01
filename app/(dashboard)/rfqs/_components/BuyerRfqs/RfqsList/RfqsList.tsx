import cls from './RfqsList.module.css'
import type { RfqsItem } from '@/components/modules/types/rfqs.types'
import RfqsListItem from '../RfqsListItem'
import RfqsListEmpty from '../RfqsListEmpty'
import { useDrawer } from '@/components/modules/hooks/useDrawer'
import Drawer from '@/components/shared/ui/Drawer'
import RfqsDrawer from '../RfqsDrawer'
import { useState } from 'react'
import RfqDeleteDraftModal from '../RfqDeleteDraftModal'

type RfqsListProps = {
    rfqsList: RfqsItem[]
}

export default function RfqsList({rfqsList}:RfqsListProps){
    const drawer = useDrawer();
    const [deletedId, setDeletedId] = useState<number | null>(null)
    const handleShowDrawer = (id:number) =>{
        drawer.open(id)
    }
    const handleCloseDrawer = () =>{
        drawer.close();
    }
    const handleShowDeleteDraftModal = (id:number) =>{
        setDeletedId(id)
    }
    const handleCloseDeleteDraftModal = () =>{
        setDeletedId(null)
    }

    console.log('list = ',rfqsList)
    return(
        <>
        <ul className={cls.rfqsList}>
            {rfqsList.length!==0 && rfqsList.map((item)=>(
                <RfqsListItem 
                    key={item.id} 
                    rfq={item} 
                    openDrawer={()=>handleShowDrawer(item.id)} showDeleteDraftModal={handleShowDeleteDraftModal}
                />
            ))}
            {rfqsList.length == 0 && <RfqsListEmpty />}
        </ul>
        {drawer.id && 
            <Drawer onClose={handleCloseDrawer}>
                <RfqsDrawer id={drawer?.id} onClose={handleCloseDrawer}/>
            </Drawer>
        }
        {deletedId && 
            <RfqDeleteDraftModal onClose={handleCloseDeleteDraftModal} id={deletedId}/>
        }
        </>

    )
}