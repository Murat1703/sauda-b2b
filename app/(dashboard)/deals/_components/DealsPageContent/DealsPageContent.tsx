import Title from '@/components/shared/ui/Title'
import cls from './DealsPageContent.module.css'
import DealsPageList from '../DealsPageList'

export default function DealsPageContent(){
    return(
        <div className={cls.dealsPageContent}>
            <Title as='h1' size='xl'>
                Сделки
            </Title>
            <DealsPageList />
        </div>
    )
}