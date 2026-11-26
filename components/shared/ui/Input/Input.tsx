import type { ComponentProps } from 'react';
import cls from './Input.module.css'

type InputProps = ComponentProps<'input'>;

export default function Input({
    className,
    ...props
}: InputProps){
    return(
        <input 
            {...props}
            className={`${cls.input} ${className ?? ''}`}
        />
    )
}