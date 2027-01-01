import cls from './Counter.module.css'

type Props = {
    value:number,
    className?: string
}
export default function Counter({className, value}:Props){
    return(
        <span className={`${cls.counter} ${className? className: '' }`}>
            {value}
        </span>
    )
}