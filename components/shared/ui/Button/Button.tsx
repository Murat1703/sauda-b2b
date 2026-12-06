import cls from './Button.module.css'
import type { ComponentProps } from 'react';


type ButtonProps = ComponentProps<'button'>;

export default function Button({
    children, onClick, className, type='button'
}:ButtonProps){
    return(
        <button type={type} onClick={onClick} className={`${cls.btn} ${className ? className : ""}`}>
            {children}
        </button>
    )
}