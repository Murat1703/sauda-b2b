import cls from './RfqsDrawerResponseDetails.module.css'
import type { ResponseItem } from '@/components/modules/types/responses.types'
import { formatDateTime } from '@/components/shared/lib/date/formatDateTime'
import Switcher from '@/components/shared/ui/Switcher'
import Title from '@/components/shared/ui/Title'
import { useState } from 'react'
import { formatNumber } from '@/components/shared/lib/counts/formatNumber'
import Button from '@/components/shared/ui/Button'
import { CancelIcon, CheckIcon, EditIcon } from '@/components/shared/ui/icons'
import RfqsDrawerResposnseCancel from '../RfqsDrawerResposnseCancel'

type Props ={
    responseItem : ResponseItem
}
export default function RfqsDrawerResponseDetails({responseItem}: Props){

    const [isActive, setIsActive] = useState(false)

    const [showCancelModal, setShowCancelModal] = useState(false)

    const handleToggleIsActive = () =>{
        setIsActive(!isActive)
    }

    console.log(responseItem)

    return(
        <div className={cls.responseInfoTable}>
            <div className={cls.responseInfoTableBody}>
                <div className={cls.responsesInfoTableTitle}>
                    <Title as="h4" size="md">
                        Предложение поставщика
                    </Title>
                    <span>Дата отклика: {formatDateTime(responseItem.submitted_at)}</span>
                </div>
                <div className={cls.customBlock}>
                    <Switcher active={isActive} onClick={handleToggleIsActive}/>
                    <span>Выбор позиций и количества </span>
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
                        {responseItem.items.map((item, index)=>
                        <tr key={index}>
                            <td>{index + 1}</td>
                            <td>
                                <div className={cls.itemNameBlock}>
                                    <span>{item.name}</span>
                                    <span>{item.model}</span>
                                </div>
                            </td>
                            <td>{item.quantity}</td>
                            <td>{item.unit.name}</td>
                            <td>{formatNumber(item.price)}</td>
                            <td>{formatNumber(item.sum)}</td>
                        </tr>
                        )}
                    </tbody>
                    <tfoot>
                        <tr>
                            <td colSpan={4}></td>
                            <td>Итого</td>
                            <td>{formatNumber(responseItem.items_total)} ₸</td>
                        </tr>
                        <tr>
                            <td colSpan={4}></td>
                            <td>C Доставкой</td>
                            <td>{formatNumber(responseItem.total)} ₸</td>
                        </tr>
                    </tfoot>
                </table>
            </div>
            <div className={cls.responseInfoTableFooter}>
                <Button onClick={()=>setShowCancelModal(true)}>
                    <CancelIcon />
                    <span>Отклонить</span>
                </Button>
                <Button>
                    <EditIcon />
                    <span>Отправить на доработку</span>
                </Button>
                <Button>
                    <CheckIcon />
                    <span>Выбрать предложение</span>
                </Button>
            </div>
            {showCancelModal && <RfqsDrawerResposnseCancel responseItem={responseItem} onClose={()=>setShowCancelModal(false)}/>}
        </div>
    )
}