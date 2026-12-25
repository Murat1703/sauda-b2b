import Title from '@/components/shared/ui/Title'
import cls from './SupplierRfqsEmtpy.module.css'

export default function SupplierRfqsEmtpy(){
    return(
        <div className={cls.empty}>
            <div>
                <Title as='h3' size='l'>
                    Заявки не найдены
                </Title>
                <span>Заявки не найдены</span>
            </div>
        </div>
    )
}