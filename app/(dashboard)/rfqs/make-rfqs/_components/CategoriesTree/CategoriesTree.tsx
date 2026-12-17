'use client';

import cls from './CategoriesTree.module.css';
import type { Category } from '@/components/modules/types/categories.types';
import { useClickOutside } from '@/components/modules/hooks/useClickOutside';
import { useRef } from 'react';

type TreeProps = {
    categories: Category[];
    select: (cat: Category) => void;
};

type Props = TreeProps & {
    close: () => void;
};

function CategoryList({ categories, select }: TreeProps) {
    return (
        <div>
            {categories.map(cat => (
                <div key={cat.id}>
                    <div onClick={() => select(cat)}>
                        {cat.name}
                    </div>

                    {cat.children?.length > 0 && (
                        <div className={cls.children}>
                            <CategoryList
                                categories={cat.children}
                                select={select}
                            />
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}

export default function CategoriesTree({
    categories,
    select,
    close
}: Props) {

    const ref = useRef<HTMLDivElement>(null);

    useClickOutside(ref, close);

    return (
        <div className={cls.categoriesWrapper} ref={ref}>
            <CategoryList
                categories={categories}
                select={select}
            />
        </div>
    );
}