import FilterTags from "@/app/(dashboard)/suppliers/_components/FilterTags"
import { DealsListFilters } from "@/components/modules/types/deals.types";
import { CloseCircleIcon } from "@/components/shared/ui/icons";
import { dealsStatuses } from "@/components/shared/lib/variables";
import { Supplier } from "@/app/(dashboard)/suppliers/suppliers.types";

type Props = {
    filters: DealsListFilters,
    setFilter: <K extends keyof DealsListFilters>(
        key: K,
        value: DealsListFilters[K]
    ) => void;
    onReset: () => void,
    suppliers?: Supplier[]
}
export default function DealsFilterTags({suppliers, filters, setFilter, onReset}:Props) {

    const handleRemoveSort  = () =>{
        setFilter(
            'sort',
            ''
        );    
    }

    const handleRemoveStatus = (status: string) => {
        setFilter(
            'status',
            (filters.status ?? []).filter(item => item !== status)
        );
    };
    const handleRemoveId = (id:number) => {
        setFilter(
            'supplier_id',
            (filters.supplier_id?? []).filter(item => item !== id)
        );
    };
    const handleRemoveСreatedFrom = () => {
        setFilter(
            'created_from',
            ''
        );
    };
    const handleRemoveСreatedTo = () => {
        setFilter(
            'created_to',
            ''
        );
    };

    console.log('suppliers', suppliers)

    return(
        <FilterTags>
            {filters.sort &&
            (<button onClick={handleRemoveSort}>
                <div>
                    <span>Статус:</span>
                    <span>
                        {filters.sort == 'newest'? 'Сначала новые': 'Сначала старые'}
                    </span>
                </div>
                <CloseCircleIcon />
            </button>)
            }
            {filters.status && 
            filters.status.map((status, index)=>(
                <button key={index} onClick={()=>handleRemoveStatus(status)}>
                    <div>
                        <span>Статус:</span>
                        <span>{dealsStatuses.find(item => item.value == status)?.label ?? status}</span>
                    </div>
                    <CloseCircleIcon />
                </button>
            ))}
            {filters.supplier_id && 
            filters.supplier_id.map((id, index)=>(
                <button key={index} onClick={()=>handleRemoveId(id)}>
                    <div>
                        <span>Поставщик:</span>
                        <span>{suppliers?.find(supplier => supplier.id === id)?.name ?? 'Не найден'}</span>
                    </div>
                    <CloseCircleIcon />
                </button>
            ))}
            {filters.created_from && 
            (
                <button onClick={handleRemoveСreatedFrom}>
                    <div>
                        <span>Дата создания от:</span>
                        <span>{filters.created_from
                        ? filters.created_from
                        : 'Не указана дата'}</span>
                    </div>
                    <CloseCircleIcon />
                </button>
            )}
            {filters.created_to && 
            (
                <button onClick={handleRemoveСreatedTo}>
                    <div>
                        <span>Дата создания до:</span>
                        <span>{filters.created_to
                        ? filters.created_to
                        : 'Не указана дата'}</span>
                    </div>
                    <CloseCircleIcon />
                </button>
            )}
            <button onClick={onReset}>Очистить</button>
        </FilterTags>
    )
}