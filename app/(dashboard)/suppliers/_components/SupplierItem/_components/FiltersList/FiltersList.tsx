import cls from './FiltersList.module.css'

type props = {
    className?:string
    children: React.ReactNode,
}
export default function FiltersList({className, children}:props){
    return(
        <div className={`${cls.filtersList} ${className? className : ''}`} >
            {children}
        </div>
    )
}