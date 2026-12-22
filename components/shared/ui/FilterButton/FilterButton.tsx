import type { ButtonHTMLAttributes } from 'react';
import cls from './FilterButton.module.css';

type FilterButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    active?: boolean;
    onClick?: ()=>void};

export default function FilterButton({
    active = false,
    children,
    className = '',
    onClick,
    ...props
}: FilterButtonProps) {
    return (
        <button
            onClick={onClick}
            type="button"
            className={`${cls.filterButton} ${
                active ? cls.active : ''
            } ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}