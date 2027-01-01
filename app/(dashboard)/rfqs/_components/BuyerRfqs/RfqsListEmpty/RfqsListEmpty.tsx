import Title from '@/components/shared/ui/Title'
import cls from './RfqsListEmpty.module.css'

export default function RfqsListEmpty(){
    return(
        <div className={cls.empty}>
            <div>
                <Title as='h3' size='lg'>
                    Заявки не найдены
                </Title>
                <p>Вы не создали еще ни одной заявки. Чтобы создать заявку, нажмите соответсвующую кнопку в верхнем правом углу экрана.</p>
            </div>
        </div>
    )
}