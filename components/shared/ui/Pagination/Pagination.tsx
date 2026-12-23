'use client';

import { ChevronDropDownIcon } from '../icons';
import cls from './Pagination.module.css';
import type { PaginationProps } from './Pagination.types.ts';
import { getPaginationPages } from './Pagination.utils';
import { useState } from 'react';

export default function Pagination({
    currentPage,
    lastPage,
    perPage,
    isDeliveries=false,
    perPageOptions = isDeliveries == true?[3, 6, 9, 12]: [10, 20, 50, 100],
    onPageChange,
    onPerPageChange,
    disabled = false
}: PaginationProps) {

    const pages = getPaginationPages(
        currentPage,
        lastPage
    );

    const [showOptions, setShowOptions] = useState(false)

    const handleShowOptions = ()=>{
        setShowOptions(true)
    }
    const handleCloseOptions = async()=>{
        setShowOptions(false)
    }

    console.log(showOptions)

    return (
        <div className={cls.pagination}>

            <div className={cls.perPage} onClick={handleShowOptions}>
                <span>Показывать по: {perPage}</span>
                <ChevronDropDownIcon />
                {showOptions == true && 
                <ul className={cls.optionsList}>
                    {perPageOptions.map(option => (
                        <li 
                            key={option} 
                            value={option} 
                            onClick={(e)=>{
                                e.stopPropagation();
                                onPerPageChange(Number(option)); handleCloseOptions()}
                            }
                        >
                            {option}
                        </li>
                    ))}
                </ul>}

            </div>

            <nav
                className={cls.navigation}
                aria-label="Пагинация"
            >
                <button
                    type="button"
                    aria-label="Предыдущая страница"
                    disabled={disabled || currentPage <= 1}
                    onClick={() =>
                        onPageChange(currentPage - 1)
                    }
                >
                    ←
                </button>

                {pages.map((page, index) =>
                    page === '...' ? (
                        <span
                            key={`dots-${index}`}
                            className={cls.dots}
                        >
                            ...
                        </span>
                    ) : (
                        <button
                            type="button"
                            key={page}
                            disabled={disabled}
                            aria-current={
                                currentPage === page
                                    ? 'page'
                                    : undefined
                            }
                            className={
                                currentPage === page
                                    ? cls.active
                                    : ''
                            }
                            onClick={() => onPageChange(page)}
                        >
                            {page}
                        </button>
                    )
                )}

                <button
                    type="button"
                    aria-label="Следующая страница"
                    disabled={
                        disabled || currentPage >= lastPage
                    }
                    onClick={() =>
                        onPageChange(currentPage + 1)
                    }
                >
                    →
                </button>
            </nav>

        </div>
    );
}