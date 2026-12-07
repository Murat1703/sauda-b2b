import { useRfqsItemComparison } from '@/components/modules/hooks/useRfqs';
import cls from './RfqsComparison.module.css'
import Title from '@/components/shared/ui/Title';
import { CloseIcon } from '@/components/shared/ui/icons';


type Props = {
    id: number,
    onClose: ()=>void;
}

export default function RfqsComparison ({id, onClose}:Props) {
    const {rfqsItemComparison } = useRfqsItemComparison(id)

    if (!rfqsItemComparison.data) return 

    if (rfqsItemComparison.isLoading) return <span>Загрузка сравнительного анализа</span>

    console.log('Дата =- ',rfqsItemComparison.data)


    return(
        <div className={cls.comparisonModalWrapper} onClick={onClose}>
            <div className={cls.comparisonContent} onClick={(e)=>e.stopPropagation()}>
                <div className={cls.header}>
                    <Title as='h3' size='lg'>
                        Сравнительный анализ откликов {rfqsItemComparison.data.rfq.number}
                    </Title>
                    <button onClick={onClose}>
                        <CloseIcon />
                    </button>
                </div>
            </div>
        </div>
    )
}