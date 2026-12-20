import cls from './Switcher.module.css'
import { ComponentPropsWithoutRef } from 'react';

type FilterButtonProps = ComponentPropsWithoutRef<'button'> & {
    active?: boolean;
    onClick?: () => void;
};

export default function Switcher({
    active = false,
    className = '',
    type = 'button',
    onClick,
    ...props
}:FilterButtonProps){
    return(
        <button className={`${cls.switcherBtn} ${active? cls.active: ''} ${className}`} {...props} onClick={onClick} type='button'>
            <div>
                <span></span>
            </div>
        </button>
    )
}