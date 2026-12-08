
import cls from './ApprovalRfqsItem.module.css'

type Props = {
    onClick: ()=>void,
    children: React.ReactNode
}
export default function ApprovalRfqsItem({onClick,children}:Props){
    return(
        <li className={cls.item} onClick={onClick}>
            {children}
        </li>
    )
}