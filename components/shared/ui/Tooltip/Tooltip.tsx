// import { TooltipArrow } from '../icons'
// import cls from './Tooltip.module.css'
// import { createPortal } from 'react-dom'
// import { RefObject } from 'react'

// type Props ={
//     anchor: RefObject<HTMLButtonElement | null>,
//     text:string
// }
// export default function Tooltip({text, anchor}:Props){
//     return (
//         <div className={cls.tooltipWrapper}   >
//             <span>{text}</span>
//             <TooltipArrow />
//         </div>
//     );
// }

'use client';

import { TooltipArrow } from '../icons';
import cls from './Tooltip.module.css';
import { createPortal } from 'react-dom';
import { useEffect, useState, type RefObject } from 'react';

type Props = {
    anchor: RefObject<HTMLButtonElement | null>;
    text: string;
};

export default function Tooltip({ text, anchor }: Props) {
    const [position, setPosition] = useState<{
        top: number;
        left: number;
    } | null>(null);

    const isOpen = position !== null;

    useEffect(() => {
        const element = anchor.current;

        if (!element) return;

        const show = () => {
            const rect = element.getBoundingClientRect();

            setPosition({
                top: rect.top - 6,
                left: rect.left + rect.width / 2
            });
        };

        const hide = () => setPosition(null);

        element.addEventListener('mouseenter', show);
        element.addEventListener('mouseleave', hide);

        return () => {
            element.removeEventListener('mouseenter', show);
            element.removeEventListener('mouseleave', hide);
        };
    }, [anchor]);

    useEffect(() => {
        if (!isOpen) return;

        const updatePosition = () => {
            const rect = anchor.current?.getBoundingClientRect();

            if (!rect) return;

            setPosition({
                top: rect.top - 6,
                left: rect.left + rect.width / 2
            });
        };

        window.addEventListener('scroll', updatePosition, true);
        window.addEventListener('resize', updatePosition);

        return () => {
            window.removeEventListener('scroll', updatePosition, true);
            window.removeEventListener('resize', updatePosition);
        };
    }, [isOpen, anchor]);

    if (!position) return null;

    return createPortal(
        <div
            className={cls.tooltipWrapper}
            style={{
                top: position.top,
                left: position.left
            }}
        >
            <span>{text}</span>
            <TooltipArrow />
        </div>,
        document.body
    );
}