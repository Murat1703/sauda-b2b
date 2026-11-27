import type { ButtonHTMLAttributes } from 'react';
import cls from './FilterButton.module.css';

type FilterButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    active?: boolean;
};

export default function FilterButton({
    active = false,
    children,
    className = '',
    ...props
}: FilterButtonProps) {
    return (
        <button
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