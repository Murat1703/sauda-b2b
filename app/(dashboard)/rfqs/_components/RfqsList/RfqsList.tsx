import cls from './RfqsList.module.css'
import type { RfqsItem } from '@/components/modules/types/rfqs.types'
import RfqsListItem from '../RfqsListItem'
import RfqsListEmpty from '../RfqsListEmpty'
import { useDrawer } from '@/components/modules/hooks/useDrawer'
import Drawer from '@/components/shared/ui/Drawer'
import RfqsDrawer from '../RfqsDrawer'

type RfqsListProps = {
    rfqsList: RfqsItem[]
}

export default function RfqsList({rfqsList}:RfqsListProps){
    const drawer = useDrawer();

    const handleShowDrawer = (id:number) =>{
        drawer.open(id)
    }
    const handleCloseDrawer = () =>{
        drawer.close();
    }
    console.log('drawer  = =', drawer)
    return(
        <>
        <ul className={cls.rfqsList}>
            {rfqsList.length!==0 && rfqsList.map((item)=>(
                <RfqsListItem key={item.id} rfq={item} openDrawer={()=>handleShowDrawer(item.id)}/>
            ))}
            {rfqsList.length == 0 && <RfqsListEmpty />}
        </ul>
        {drawer.id && 
            <Drawer onClose={handleCloseDrawer}>
                <RfqsDrawer id={drawer?.id} onClose={handleCloseDrawer}/>
            </Drawer>
        }
        </>

    )
}