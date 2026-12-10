import cls from './DealListItem.module.css'


type DealItemProps = {
    children: React.ReactNode
}

export default function DealListItem ({children}:DealItemProps){
    return(
        <li className={cls.dealItem}>
            {children}
        </li>
    )
}