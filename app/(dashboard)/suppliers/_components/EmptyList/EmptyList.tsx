import Title from '@/components/shared/ui/Title'
import cls from './EmptyList.module.css'

export default function EmptyList(){
    return(
        <div className={cls.emptyList}>
            <div className={cls.textWrapper}>
                <Title as='h3' size='lg'>Нет данных</Title>
                <span>Информация о данных в данном разделе пока отсутсвует</span>
            </div>
        </div>
    )
}