import Title from '@/components/shared/ui/Title'
import cls from './MembersPageContent.module.css'
import Button from '@/components/shared/ui/Button'
import { PlusIcon } from '@/components/shared/ui/icons'

export default function MembersPageContent () {
    return(
        <div className={cls.pageContent}>
            <div className={cls.titleBlock}> 
                <Title as='h1' size='xl'>
                    Сотрудники и роли
                </Title>
                <Button>
                    <PlusIcon />
                    <span>Добавить сотрудника</span>
                </Button>
            </div>
        </div>
    )
}