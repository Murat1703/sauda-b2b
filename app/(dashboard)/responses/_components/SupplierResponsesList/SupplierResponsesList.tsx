import { SupplierResponseItem } from '@/components/modules/types/responses.types'
import cls from './SupplierResponsesList.module.css'
import SupplierReponsesListItem from '../SupplierReponsesListItem/SupplierReponseItem'
import { useDrawer } from '@/components/modules/hooks/useDrawer'
import SupplierResponsesDrawer from '../SupplierResponsesDrawer'


type Props = {
    responses: SupplierResponseItem[]
}
export default function SupplierResponsesList({responses}:Props){
    const drawer = useDrawer();

    const handleShowResponsesDrawer = (id:number) =>{
        drawer.open(id)
    }
    const handleCloseResponseDrawer = () =>{
        drawer.close()
    }
    return(
        <>
        <ul className={cls.list}>
            {responses.map((response)=> (
                <SupplierReponsesListItem openDrawer={()=>handleShowResponsesDrawer(response.id)} closeDrawer={handleCloseResponseDrawer} key={response.id} response={response}/>
            ))}
        </ul>
        {drawer.id !== null && 
            <SupplierResponsesDrawer id={drawer.id} onClose={handleCloseResponseDrawer}/>
        }
        </>
    )
}