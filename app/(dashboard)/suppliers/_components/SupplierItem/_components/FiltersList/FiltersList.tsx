import cls from './FiltersList.module.css'

type props = {
    children: React.ReactNode
}
export default function FiltersList({children}:props){
    return(
        <div className={cls.filtersList}>
            {children}
        </div>
    )
}