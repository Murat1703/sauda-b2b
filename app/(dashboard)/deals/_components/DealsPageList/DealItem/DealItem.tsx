import cls from './DealItem.module.css'


type DealItemProps = {
    children: React.ReactNode
}

export default function DealItem ({children}:DealItemProps){
    return(
        <li className={cls.dealItem}>
            {children}
        </li>
    )
}