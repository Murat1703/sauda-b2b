'use client'

import Title from '@/components/shared/ui/Title'
import cls from './RfqsContent.module.css'
import Button from '@/components/shared/ui/Button'
import { PlusIcon } from '@/components/shared/ui/icons'
import RfqsInfo from '../RfqsInfo'
import { useRfqs } from '@/components/modules/hooks/useRfqs'

export default function RfqsContent(){

    const {rfqs} = useRfqs();

    if (!rfqs.data) return

    return(
        <div className={cls.rgfqsContent}>
            <div className={cls.rfqsTitleBlock}>
                <Title as='h1' size='xl'>
                    Заявки
                </Title>
                <Button>
                    <PlusIcon />
                    <span>Создать заявку</span>
                </Button>
            </div>
            <RfqsInfo rfqs={rfqs.data}/>
        </div>
    )
}