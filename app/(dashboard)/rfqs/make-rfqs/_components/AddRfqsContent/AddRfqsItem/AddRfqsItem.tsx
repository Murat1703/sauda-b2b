import cls from './AddRfqsItem.module.css'

type Props = {
    children: React.ReactNode
}

export default function AddRfqsItem({children}:Props){
    return(
        <div className={cls.item}>
            {children}
        </div>
    )
}