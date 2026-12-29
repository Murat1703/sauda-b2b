import { TooltipArrow } from '../icons'
import cls from './Tooltip.module.css'

type Props ={
    text:string
}
export default function Tooltip({text}:Props){
    return(
        <div className={cls.tooltipWrapper}>
            <span>{text}</span>
            <TooltipArrow />
        </div>


    )
}