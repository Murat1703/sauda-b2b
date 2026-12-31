'use client';

import cls from './Tabs.module.css';
import type { TabsProps } from './Tabs.types';

export default function Tabs<T extends string>({
    items,
    value,
    onChange,
    className,
}: TabsProps<T>) {
    return (
        <div className={`${cls.tabs} ${className ?? ''}`}>
            {items.map(item => (
                <button
                    key={item.value}
                    type="button"
                    disabled={item.disabled}
                    aria-pressed={value === item.value}
                    className={`
                        ${cls.tab}
                        ${value === item.value ? cls.active : ''}
                    `}
                    onClick={() => onChange(item.value)}
                >
                    <div className={cls.tabContent}>
                        {item.label}
                        {((item.count !== undefined)&& (item.count !==0 ) )&& (
                            <span className={cls.count}>
                                {item.count}
                            </span>
                        )}
                    </div>
                    <span></span>

                </button>
            ))}
        </div>
    );
}