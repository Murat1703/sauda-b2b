'use client'

import Title from '@/components/shared/ui/Title'
import cls from './RfqsContent.module.css'
import Button from '@/components/shared/ui/Button'
import { PlusIcon } from '@/components/shared/ui/icons'
import RfqsInfo from '../RfqsInfo'
import Link from 'next/link'

export default function RfqsContent(){


    return(
        <div className={cls.rgfqsContent}>
            <div className={cls.rfqsTitleBlock}>
                <Title as='h1' size='xl'>
                    Заявки
                </Title>
                <Link href={'/rfqs/make-rfqs'}>
                    <PlusIcon />
                    <span>Создать заявку</span>
                </Link>
            </div>
            <RfqsInfo />
        </div>
    )
}