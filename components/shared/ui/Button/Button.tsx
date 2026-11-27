import cls from './Button.module.css'
import type { ComponentProps } from 'react';


type ButtonProps = ComponentProps<'button'>;


export default function Button({
    children, onClick
}:ButtonProps){
    return(
        <button onClick={onClick} className={cls.btn}>
            {children}
        </button>
    )
}