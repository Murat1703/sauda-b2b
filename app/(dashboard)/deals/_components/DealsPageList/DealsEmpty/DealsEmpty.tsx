import Title from '@/components/shared/ui/Title'
import cls from './DealsEmpty.module.css'

export default function DealsEmpty (){
    return(
        <div className={cls.empty}>
            <div>
                <Title as='h3' size='lg'>Сделки не найдены</Title>
                <span>Вы еще не заключили ни одной сделки. Сделка отобразиться здесь после согласования заявки с конкретным поставщиком.</span>
            </div>
        </div>
    )
}