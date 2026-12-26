import { useSupplierRfqs } from "@/components/modules/hooks/useRfqs"
import cls from './SupplierRfqsList.module.css'
import { useQueryTab } from "@/components/modules/hooks/useQueryTab";
import { rfqsSupplierTabFilters, tabs } from "./supplierrfqs.tabs.config";
import Tabs from "@/components/shared/ui/Tabs";
import { useRfqsSuppliersFilters } from "@/components/modules/hooks/useRfqsFilters";
import FiltersList from "@/app/(dashboard)/suppliers/_components/SupplierItem/_components/FiltersList";
import { AllFiltersIcon, ChevronDropDownIcon, CloseCircleIcon, FilterNewIcon, SearchIcon } from "@/components/shared/ui/icons";
import SupplierRfqsEmtpy from "../SupplierRfqsEmpty";
import { useRef, useState } from "react";
import { useClickOutside } from "@/components/modules/hooks/useClickOutside";
import FilterTags from "@/app/(dashboard)/suppliers/_components/FilterTags";
import SupplierRfqsListItems from "../SupplierRfqsListItems";
import { useDictionaries } from "@/components/modules/hooks/useDictionaries";

export default function SupplierRfqsList(){

    const [showSortList, setShowSortList] = useState(false);
    const sortListRef = useRef<HTMLUListElement>(null)
    useClickOutside(sortListRef, ()=>setShowSortList(false))

    const { activeTab, setActiveTab } = useQueryTab(
            'all',
            rfqsSupplierTabFilters,
    );

    const {dictionaries} = useDictionaries();

    const {supplierRfqs} = useSupplierRfqs({
        per_page: 10,
        page: 1, 
        tab: activeTab,
    });

    const {filters, setFilter, resetFilters} = useRfqsSuppliersFilters();

    

    if (supplierRfqs.isLoading) return <span>Загрузка...</span>
    if (supplierRfqs.isError) return <span>{supplierRfqs.error.message}</span>
    if (!supplierRfqs.data) return 
    if (dictionaries.isLoading) return <span>Загрузка...</span>
    if (dictionaries.isError) return <span>{dictionaries.error.message}</span>
    if (!dictionaries.data) return 

    console.log(dictionaries.data)

    const handleShowSortList = () =>{
        setShowSortList(true)
    }
    const handleSetSortFilter  = (e:React.MouseEvent<HTMLLIElement>, sort: string) =>{
        e.stopPropagation();
        setFilter('sort', sort);
        setShowSortList(false)
    }

    console.log(supplierRfqs.data)

    const hasFilters = filters.sort!==''

    return(
        <div className={cls.supplierRfqsListWrapper}>
            <Tabs
                items={tabs}
                value={activeTab}
                onChange={setActiveTab}
            />
            <FiltersList className={supplierRfqs.data.data.length == 0 ? cls.empty : ''}>
                <div className={cls.filterBtns}>
                    <button onClick={handleShowSortList}>
                        <FilterNewIcon />
                        <span>Новые</span>
                        {showSortList && 
                        <ul className={cls.dropdown} ref={sortListRef}>
                            <li onClick={(e)=>handleSetSortFilter(e, 'newest')}>Новые</li>
                            <li onClick={(e)=>handleSetSortFilter(e, 'oldest')}>Старые</li>
                            <li onClick={(e)=>handleSetSortFilter(e, 'deadline')}>По дате</li>
                        </ul>
                        }
                    </button>
                    <button>
                        <span>Регион</span>
                        <ChevronDropDownIcon />
                    </button>
                    <button>
                        <span>Статусы</span>
                        <ChevronDropDownIcon />
                    </button>
                    <button>
                        <span>Категория</span>
                        <ChevronDropDownIcon />
                    </button>
                    <button>
                        <span>Участие</span>
                        <ChevronDropDownIcon />
                    </button>
                    <button>
                        <AllFiltersIcon/>
                        <span>Все фильтры</span>
                    </button>
                </div>
                <div className={cls.right}>
                    <div>
                        <span>По № заявки</span>
                        <ChevronDropDownIcon />
                    </div>
                    <input placeholder="Поиск"/>
                    <SearchIcon />
                </div>

            </FiltersList>
            {hasFilters && 
            <FilterTags>
                {filters.sort !== '' && 
                    <button onClick={()=>setFilter('sort', '')}>    
                        <div>
                            <span>Сортировать: </span>
                            <span>
                                {filters.sort == 'newest' && 'Сначала новые'}
                                {filters.sort == 'oldest' && 'Сначала Старые'}
                                {filters.sort == 'deadline' && 'По дате'}
                            </span>
                        </div>
                        <CloseCircleIcon />
                    </button>
                }
                <button onClick={()=>resetFilters()}>Очистить</button>
            </FilterTags>
            }
            {supplierRfqs.data.data.length == 0 && <SupplierRfqsEmtpy />}
            {supplierRfqs.data.data.length !== 0 && <SupplierRfqsListItems />}
        </div>
    )
}