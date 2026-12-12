import cls from './DealListItem.module.css'


type DealItemProps = {
    openDrawer: ()=>void;
    children: React.ReactNode
}

export default function DealListItem ({openDrawer,children}:DealItemProps){
    return(
        <li className={cls.dealItem} onClick={openDrawer}>
            {children}
        </li>
    )
}