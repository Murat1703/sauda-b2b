import { ApprovalRfqs } from '@/components/modules/types/approvals.types'
import cls from './ApprovalRfqModalItems.module.css'
import Title from '@/components/shared/ui/Title'
import { ChevronDropDownIcon } from '@/components/shared/ui/icons'
import { useRfqsItem } from '@/components/modules/hooks/useRfqs'
import { RfqsItem } from '@/components/modules/types/rfqs.types'

type Props = {
    rfq: RfqsItem
}

export default function ApprovalRfqModalItems ({rfq}:Props){




    return(
        <div className={cls.approvalModalItems}>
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
                        <th>
                            №
                        </th>
                        <th>
                            Наименование
                        </th>
                        <th>
                            Модель/Артикул
                        </th>
                        <th>
                            Бренд
                        </th>
                        <th>
                            Кол-во
                        </th>
                        <th>
                            Ед.
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {rfq?.items?.map((item, index)=>(
                        <tr key={index}>
                            <td>
                                {index+1}
                            </td>
                            <td>
                                {item.name}
                            </td>
                            <td>
                                {item.brand}
                            </td>
                            <td>
                                {item.model}
                            </td>
                            <td>
                                {item.quantity}
                            </td>
                            <td>
                                {item.unit.name}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    )
}