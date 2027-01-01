import cls from './RfqsFiltersBar.module.css'
import { RemoveIcon } from '@/components/shared/ui/icons';
import { RfqsFilters } from '@/components/modules/types/rfqs.types';
import { useObjects } from '@/components/modules/hooks/useObjects';
import { useCategories } from '@/components/modules/hooks/useCategories';
import { findCategoryById } from '@/components/shared/lib/categories/findCategoryById';
import { formatUniversalDate } from '@/components/shared/lib/date/formatUniversalDate';
import FilterTags from '@/app/(dashboard)/suppliers/_components/FilterTags';
import { CategoriesResponse } from '@/components/modules/types/categories.types';
import { ObjectsResponse } from '@/components/modules/types/objects.type';

type Props = {
    categories: CategoriesResponse,
    objects: ObjectsResponse,
    filters: RfqsFilters,
    setFilter: <K extends keyof RfqsFilters>(
        key: K,
        value: RfqsFilters[K]
    ) => void;
    onReset: () => void,

}
export default function RfqsFiltersBar({categories, objects, filters,setFilter, onReset}:Props){


    const handleRemove = (status: string) =>{
        setFilter(
            'status',
            filters.status.filter(item => item !== status)
        );
    }
    const handleRemoveObject = (objectId: number) =>{
        setFilter(
            'object_id',
            filters.object_id.filter(id => id !== objectId)
        );
    }

    const handleRemoveCategory = (catId: number) =>{
        setFilter(
            'category_id',
            filters.category_id.filter(id => id !== catId)
        );
    }
    const handleRemoveCreatedFrom = () =>{
        setFilter(
            'created_from',
            ''
        );
    }
    const handleRemoveCreatedTo = () =>{
        setFilter(
            'created_to',
            ''
        );
    }
    const handleRemoveSort = () =>{
        setFilter(
            'sort',
            ''
        );
    }

    return(
        <FilterTags>
            {filters.sort && (
                <button className={cls.filterItem} onClick={handleRemoveSort} >
                    <div>
                        <span>Сортировать по:</span>
                        <span>
                            {filters.sort == 'deadline' && 'Срокам сдачи'}
                            {filters.sort == 'newest' && 'Сначала новые'}
                            {filters.sort == 'oldest' && 'Сначала старые'}
                        </span>
                    </div>
                    <RemoveIcon />
                </button>
            )}
            {filters.status.map(status => (
                <button onClick={() => handleRemove(status)} className={cls.filterItem} key={status}>
                    <div>
                        <span>Статус:</span>
                        <span>
                            {status == 'draft' && 'Черновик'}
                            {status == 'on_approval' && 'На согласовании'}
                            {status == 'rejected' && 'Отклонена'}
                            {status == 'collecting' && 'Идет сбор откликов'}
                            {status == 'summarizing' && 'Подведение итогов'}
                            {status == 'deal_approval' && 'Согласование сделки'}
                            {status == 'closed' && 'Закрыта'}
                            {status == 'cancelled' && 'Отменена'}
                        </span>
                    </div>
                    <RemoveIcon />
                </button>
            ))}
            {filters.object_id.map(object => (
                <button className={cls.filterItem} key={object}
                onClick={() => handleRemoveObject(object)}>
                    <div>
                        <span>Объект:</span>
                        <span>
                            {objects.data.find(
                                item => item.id === object
                            )?.name ?? object}
                        </span>
                    </div>
                    <RemoveIcon />
                </button>
            ))}
            {filters.category_id.map(cat => (
                <button className={cls.filterItem} key={cat} onClick={() => handleRemoveCategory(cat)}>
                    <div>
                        <span>Категория:</span>
                        <span>
                            {findCategoryById(
                                categories.categories ?? [],
                                cat
                            )?.name ?? cat}
                        </span>
                    </div>
                    <RemoveIcon />
                </button>
            ))}
            {filters.created_to && (
                <div className={cls.filterItem} >
                    <div>
                        <span>Дата создания:</span>
                        <span>
                            {formatUniversalDate(filters.created_to)}
                        </span>
                    </div>

                    <button
                        type="button"
                        onClick={handleRemoveCreatedTo}
                    >
                        <RemoveIcon />
                    </button>
                </div>
            )}
            {filters.created_from && (
                <div className={cls.filterItem} >
                    <div>
                        <span>Дата создания:</span>
                        <span>
                            {formatUniversalDate(filters.created_from)}
                        </span>
                    </div>

                    <button
                        type="button"
                        onClick={handleRemoveCreatedFrom}
                    >
                        <RemoveIcon />
                    </button>
                </div>
            )}
            <button className={cls.resetBtn} onClick={onReset}>
                <span>Сбросить</span>
            </button>
        </FilterTags>
    )
}