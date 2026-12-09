import { CloseIcon, CloseIconWhite } from '../icons'
import cls from './SnackBar.module.css'

type Props ={
    text: string,
    onClose: ()=>void}

export default function  SnackBar ({onClose, text}:Props){
    return(
        <div className={cls.snackBar}>
            <span>{text}</span>
            <button onClick={onClose}>
                <CloseIconWhite />
            </button>
        </div>
    )
}