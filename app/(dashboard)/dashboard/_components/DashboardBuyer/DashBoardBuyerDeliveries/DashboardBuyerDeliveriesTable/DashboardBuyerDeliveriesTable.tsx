import { ShowMoreIcon } from '@/components/shared/ui/icons'
import cls from './DashboardBuyerDeliveriesTable.module.css'
import { DeliveryItem } from '@/components/modules/types/dashboard.buyer.types'

type props = {
    items: DeliveryItem[]
}

export default function DashboardBuyerDeliveriesTable({items}:props){
    return(
        <div className={cls.tableWrapper}>
            <table className={cls.table}>

                <colgroup>
                    <col style={{ width: '129px' }} />
                    <col style={{ width: '26%' }} />
                    <col style={{ width: '28%' }} />
                    <col style={{ width: '20%' }} />
                    <col style={{ width: '70px' }} />
                </colgroup>

                <thead>
                    <tr>
                        <th>Время</th>
                        <th>Объект</th>
                        <th>Поставщик</th>
                        <th>Статус</th>
                        <th></th>
                    </tr>
                </thead>

                <tbody>
                    {items?.map((item, index)=>(
                        <tr key={index}>
                            <td>10:00 - 12:00</td>
                            <td>ЖК «Hayat Meliora»</td>
                            <td>ТОО «ИзоляцияПлюс»</td>
                            <td>
                                <span className={cls.accepted}>
                                    Принята
                                </span>
                            </td>
                            <td>
                                <button
                                    type="button"
                                    aria-label="Открыть поставку"
                                    className={cls.actionButton}
                                >
                                    <ShowMoreIcon />
                                </button>
                            </td>
                        </tr>
                    ))}
                    {items?.length==0 && <tr><td>Нет данных</td></tr>}
                    
                </tbody>
            </table>
        </div>
    )
}