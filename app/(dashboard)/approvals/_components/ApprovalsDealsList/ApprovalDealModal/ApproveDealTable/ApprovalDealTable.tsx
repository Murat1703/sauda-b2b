import Title from '@/components/shared/ui/Title'
import cls from './ApprovalDealTable.module.css'
import { ChevronDropDownIcon } from '@/components/shared/ui/icons'
import { DealItem } from '@/components/modules/types/deals.types'
import { formatNumber } from '@/components/shared/lib/counts/formatNumber'

type Props = {
    deal: DealItem
}
export default function ApprovalDealTable({deal}:Props){
    return(
        <div className={cls.tableWrapper}>
            <div className={cls.title}>
                <Title as='h3' size='md'>
                    Предмет закупки
                </Title>
                <button>
                    <ChevronDropDownIcon />
                </button>
            </div>
            <table className={cls.table}>
                <thead>
                    <tr>
                        <th>№</th>
                        <th>Наименование</th>
                        <th>Кол-во</th>
                        <th>Ед.</th>
                        <th>Цена за ед.</th>
                        <th>Сумма</th>
                    </tr>
                </thead>
                <tbody>
                    {deal.items.map((item, index)=>(
                        <tr key={item.id}>
                            <td>{index+1}</td>
                            <td>
                                <div className={cls.tableItemName}>
                                    <span>{item.name}</span>
                                    <span>{item.model}</span>
                                </div>                                
                            </td>
                            <td>
                                {item.quantity}
                            </td>
                            <td>
                                {item.unit.name}
                            </td>
                            <td>
                                {formatNumber(item.price)}₸
                            </td>
                            <td>
                                {formatNumber(item.sum)}₸
                            </td>
                        </tr>
                    ))}
                </tbody>
                <tfoot>
                    <tr>
                        <td colSpan={5}>
                            Сумма
                        </td>
                        <td >
                            {formatNumber(deal.items_amount)}₸
                        </td>
                    </tr>
                    <tr>
                        <td colSpan={5}>
                            С доставкой
                        </td>
                        <td >
                            {formatNumber(deal.amount)}₸
                        </td>
                    </tr>
                </tfoot>
            </table>
        </div>
    )
}