import cls from './RfqsDrawerItem.module.css'

type Props = {
    children:React.ReactNode
}

export default function RfqsDrawerItem({children}:Props){
    return(
        <div className={cls.item}>
            {children}
        </div>
    )
}