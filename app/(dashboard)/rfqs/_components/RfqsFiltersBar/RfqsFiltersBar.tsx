import cls from './RfqsFiltersBar.module.css'
import { RemoveIcon } from '@/components/shared/ui/icons';
import { RfqsFilters } from '@/components/modules/types/rfqs.types';
import { useObjects } from '@/components/modules/hooks/useObjects';
import { useCategories } from '@/components/modules/hooks/useCategories';
import { findCategoryById } from '@/components/shared/lib/categories/findCategoryById';

type Props = {
    filters: RfqsFilters,
    setFilter: <K extends keyof RfqsFilters>(
        key: K,
        value: RfqsFilters[K]
    ) => void;
    onReset: () => void,

}
export default function RfqsFiltersBar({filters,setFilter, onReset}:Props){

    const {objects} =useObjects();    
    const {categories} =useCategories();   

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

    console.log(categories.data?.categories)

    return(
        <div className={cls.filtersBar}>
            {filters.status.map(status => (
                <div className={cls.filterItem} key={status}>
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


                    <button
                        type="button"
                        onClick={() => handleRemove(status)}
                    >
                        <RemoveIcon />
                    </button>
                </div>
            ))}
            {filters.object_id.map(object => (
                <div className={cls.filterItem} key={object}>
                    <div>
                        <span>Объект:</span>
                        <span>
                            {objects.data?.data.find(
                                item => item.id === object
                            )?.name ?? object}
                        </span>
                    </div>


                    <button
                        type="button"
                        onClick={() => handleRemoveObject(object)}
                    >
                        <RemoveIcon />
                    </button>
                </div>
            ))}
            {filters.category_id.map(cat => (
                <div className={cls.filterItem} key={cat}>
                    <div>
                        <span>Категория:</span>
                        <span>
                            {findCategoryById(
                                categories.data?.categories ?? [],
                                cat
                            )?.name ?? cat}
                        </span>
                    </div>

                    <button
                        type="button"
                        onClick={() => handleRemoveCategory(cat)}
                    >
                        <RemoveIcon />
                    </button>
                </div>
            ))}
            <button className={cls.resetBtn} onClick={onReset}>
                <span>Сбросить</span>
            </button>
        </div>
    )
}