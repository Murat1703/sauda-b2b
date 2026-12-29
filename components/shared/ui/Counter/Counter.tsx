import cls from './Counter.module.css'

type Props = {
    value:number
}
export default function Counter({value}:Props){
    return(
        <span className={cls.counter}>
            {value}
        </span>
    )
}