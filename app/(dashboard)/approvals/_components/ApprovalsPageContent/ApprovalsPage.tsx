import Title from '@/components/shared/ui/Title'
import cls from './ApprovalsPage.module.css'
import ApprovalsPageList from '../ApprovalsPageList'


export default function ApprovalsPageContent(){
    return(
        <div className={cls.content}>
            <Title as='h1' size='xl'>
                Согласования
            </Title>
            <ApprovalsPageList />
        </div>
    )
}