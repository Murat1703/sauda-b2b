
import cls from './ApprovalRfqsItem.module.css'

type Props = {
    children: React.ReactNode
}
export default function ApprovalRfqsItem({children}:Props){
    return(
        <li className={cls.item}>
            {children}
        </li>
    )
}