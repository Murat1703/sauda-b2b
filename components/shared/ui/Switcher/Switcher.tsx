import cls from './Switcher.module.css'
import { ComponentPropsWithoutRef } from 'react';

type FilterButtonProps = ComponentPropsWithoutRef<'button'> & {
    active?: boolean;
};


export default function Switcher({
    active = false,
    className = '',
    type = 'button',
    ...props
}:FilterButtonProps){
    return(
        <button className={`${cls.switcherBtn} ${active? cls.active: ''} ${className}`} {...props}>
            <div>
                <span></span>
            </div>
        </button>
    )
}