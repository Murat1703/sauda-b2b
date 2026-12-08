import cls from './ApprovalsDealsItem.module.css'


type Props = {
    children: React.ReactNode
}
export default function ApprovalsDealsItem({children}:Props){
    return(
        <li className={cls.item}>
            {children}
        </li>
    )
}