import cls from './RfqsList.module.css'
import type { RfqsItem } from '@/components/modules/types/rfqs.types'
import RfqsListItem from '../RfqsListItem'
import RfqsListEmpty from '../RfqsListEmpty'

type RfqsListProps = {
    rfqsList: RfqsItem[]
}

export default function RfqsList({rfqsList}:RfqsListProps){
    console.log('rfqsList  = =', rfqsList)
    return(
        <ul className={cls.rfqsList}>
            {rfqsList.length!==0 && rfqsList.map((item)=>(
                <RfqsListItem key={item.id} rfq={item}/>
            ))}
            {rfqsList.length == 0 && <RfqsListEmpty />}
        </ul>
    )
}