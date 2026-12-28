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
import Pagination from "@/components/shared/ui/Pagination";

export default function SupplierRfqsList(){

    const [showSortList, setShowSortList] = useState(false);
    const sortListRef = useRef<HTMLUListElement>(null)
    useClickOutside(sortListRef, ()=>setShowSortList(false))

    const { activeTab, setActiveTab } = useQueryTab(
            'active',
            rfqsSupplierTabFilters,
    );

    const {dictionaries} = useDictionaries();
    const {filters, setFilter, resetFilters} = useRfqsSuppliersFilters();

    const {supplierRfqs} = useSupplierRfqs({
        per_page: filters.per_page,
        page: filters.page, 
        tab: activeTab,
        q: filters.q
    });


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

    const handleChangePage  = (num:number) => setFilter('page', num) 
    const handleChangePerPage  = (num:number) => setFilter('per_page', num) 
    console.log(supplierRfqs.data)

    const hasFilters = filters.sort!==''

    const tabsList = tabs.map(tab => ({
        ...tab,
        count: supplierRfqs.data?.tabs[tab.value] ?? 0
    }));


    return(
        <div className={cls.supplierRfqsListWrapper}>
            <Tabs
                items={tabsList}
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
                    <input placeholder="Поиск" onChange={(e)=>setFilter('q', e.target.value)}/>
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
            {supplierRfqs.data.data.length !== 0 && <SupplierRfqsListItems rfqs={supplierRfqs.data.data}/>}
            <Pagination 
                perPage={filters.per_page}
                lastPage={supplierRfqs.data.last_page}
                currentPage={filters.page}
                onPageChange={handleChangePage}
                onPerPageChange={handleChangePerPage}
            />
        </div>
    )
}