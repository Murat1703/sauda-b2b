import Title from '@/components/shared/ui/Title'
import cls from './EmptyDeals.module.css'

export default function EmptyDeals(){
    return(
        <div className={cls.emtpyWrapper}>
            <div>
                <Title as='h3' size='lg'>
                    Сделки  не обнаружены
                </Title>
                <span>Мы не нашли ни одной сделки котрая соотеветствовала бы параметрам</span>
            </div>
        </div>
    )
}