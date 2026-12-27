import {  useSupplierDeals } from "@/components/modules/hooks/useDeals"
import cls from './SupplierDeals.module.css'
import { useQueryTab } from "@/components/modules/hooks/useQueryTab";
import { dealTabFilter, tabs } from "./supplierDealsTabs.config";
import Tabs from "@/components/shared/ui/Tabs";
import FiltersList from "@/app/(dashboard)/suppliers/_components/SupplierItem/_components/FiltersList";
import FilterButton from "@/components/shared/ui/FilterButton";
import { CalendarIcon, ChevronDropDownIcon, CloseCircleIcon, FilterNewIcon, SearchIcon } from "@/components/shared/ui/icons";
import EmptyDeals from "../EmptyDeals";
import SupplierDealsList from "../SupplierDealsList";
import Pagination from "@/components/shared/ui/Pagination";
import { useSupplierDealsFilters } from "@/components/modules/hooks/useSupplierDealsFilters";
import { useRef, useState } from "react";
import { useClickOutside } from "@/components/modules/hooks/useClickOutside";
import FilterTags from "@/app/(dashboard)/suppliers/_components/FilterTags";
import { dealsStatuses } from "@/components/shared/lib/variables";
import { useDictionaries } from "@/components/modules/hooks/useDictionaries";

export default function SupplierDeals(){

    const city = [{
        value: 'almaty', 
        label: 'Алматы'
    },{
        value: 'astana', 
        label: 'Астана'
    },{
        value: 'oskemen', 
        label: 'Усть-Каменогорск'
    }]

    const { activeTab, setActiveTab } = useQueryTab(
        'all',
        dealTabFilter,
    );

    const {dictionaries} = useDictionaries();

    const {filters, setFilter, resetFilters} = useSupplierDealsFilters();
    const {deals} = useSupplierDeals({
        tab: activeTab,
        per_page: filters.per_page,
        page: filters.page, 
        sort: filters.sort, 
        status: filters.status, 
        q: filters.q ?? ''
    });

    const tabsList = tabs.map(tab => ({
        ...tab,
        count: deals.data?.tabs?.[tab.value] ?? 0
    }));

    const [showSortList, setShowSortList] = useState(false);
    const sortListRef = useRef<HTMLUListElement>(null);
    useClickOutside(sortListRef, ()=>setShowSortList(false))
    const handleShowSortList = () =>{
        setShowSortList(true)
    }
    const handleSetSortItem = (e:React.MouseEvent<HTMLLIElement>, item:string) => {
        e.stopPropagation();
        setFilter('sort', item);
        setShowSortList(false)
    } 
    const handleRemoveSortItem = () =>{
        setFilter('sort', '')
    }


    const [showCitiesList, setShowCitiesList] = useState(false);
    const citiesListRef = useRef<HTMLUListElement>(null)
    useClickOutside(citiesListRef, ()=>setShowCitiesList(false))
    const handleShowCitiesList = ()=>{
        setShowCitiesList(true)
    }
    const handleSetCity = (e:React.MouseEvent<HTMLLIElement>, value:string) =>{
        e.stopPropagation();
        const cities = filters.city ?? [];

        const nextCities = cities.includes(value)
            ? cities.filter(item => item !== value)
            : [...cities, value];

        setFilter('city', nextCities);

        setShowCitiesList(false)
    }
    const handleRemoveCityItem = (value:string) => {
        setFilter(
            'city',
            filters.city.filter(item => item !== value)
        );
    };


    const [showStatusList, setShowStatusList] = useState(false);
    const statusListRef = useRef<HTMLUListElement>(null)
    useClickOutside(statusListRef, ()=>setShowStatusList(false))
    const handleShowStatusList = ()=>{
        setShowStatusList(true)
    }
    const handleSetStatus = (e:React.MouseEvent<HTMLLIElement>, value:string) =>{
        e.stopPropagation();
        const statuses = filters.status ?? [];

        const nextStatuses = statuses.includes(value)
            ? statuses.filter(item => item !== value)
            : [...statuses, value];

        setFilter('status', nextStatuses);

        setShowStatusList(false)
    }
    const handleRemoveStatusItem = (value:string) => {
        setFilter(
            'status',
            filters.status.filter(item => item !== value)
        );
    };



    if (deals.isLoading) return <span>Загрузка...</span>
    if (deals.isError) return <span>{deals.error.message}</span>
    if (!deals.data) return 


    const handlePageChange = (int:number)=>(
        setFilter('page', int)
    )
    const handlePerPageChange = (int:number)=>(
        setFilter('per_page', int)
    )

    console.log(deals.data)
    const hasFilters = filters.sort!=='' || filters.status.length !== 0 || filters.city.length !==0
    return(
        <div className={cls.supplierDealsWrapper}>
            <Tabs 
                items={tabsList}
                value={activeTab}
                onChange={setActiveTab}
            />
            <FiltersList className={deals.data.data.length==0 ? cls.empty: ''}>
                <div className={cls.left}>
                    <FilterButton onClick={handleShowSortList}>
                        <FilterNewIcon/>
                        <span>Сначала новые</span>
                        {showSortList && 
                        <ul className={cls.dropDown} ref={sortListRef}>
                            <li onClick={(e)=>handleSetSortItem(e, 'newest')}>Сначала новые</li>
                            <li onClick={(e)=>handleSetSortItem(e, 'oldest')}>Сначала старые</li>
                        </ul>
                        }
                    </FilterButton>
                    <FilterButton onClick={handleShowCitiesList}>
                        <span>Регион</span>
                        <ChevronDropDownIcon />
                        {showCitiesList && 
                        <ul className={cls.dropDown} ref={citiesListRef}>
                            {city.map((item)=>(
                                <li key={item.value} onClick={(e)=>handleSetCity(e, item.value)}>
                                    {item.label}
                                </li>
                            ))}
                        </ul>
                        }
                    </FilterButton>
                    <FilterButton onClick={handleShowStatusList}>
                        <span>Статусы</span>
                        <ChevronDropDownIcon />
                        {showStatusList && 
                        <ul className={cls.dropDown} ref={statusListRef}>
                            {dealsStatuses.map((status, index)=>(
                                <li key={index} onClick={(e)=>handleSetStatus(e, status.value)}>
                                    {status.label}
                                </li>
                            ))}
                        </ul>
                        }
                    </FilterButton>
                    <FilterButton>
                        <span>Закупщик</span>
                        <ChevronDropDownIcon />
                    </FilterButton>
                    <FilterButton>
                        <span>Период</span>
                        <CalendarIcon />
                    </FilterButton>

                </div>
                <div className={cls.search}>
                    <div>
                        <span>По № сделки</span>
                        <ChevronDropDownIcon/>
                    </div>
                    <input placeholder="Поиск" onChange={(e)=>setFilter('q', e.target.value)}/>
                    <SearchIcon/>
                </div>
            </FiltersList>
            {hasFilters && 
            <FilterTags>
                {filters.sort &&
                    <button onClick={handleRemoveSortItem}>
                        <div>
                            <span>Сортировка</span>
                            <span>
                                {filters.sort == 'newest' && 'Сначала новые'}
                                {filters.sort == 'oldest' && 'Сначала старые'}
                            </span>
                        </div>
                        <CloseCircleIcon />
                    </button>
                }
                {filters.status.length!== 0 &&
                    filters.status.map((status)=>(
                        <button key={status} onClick={()=>handleRemoveStatusItem(status)}>
                            <div>
                                <span>Статус</span>
                                <span>{dealsStatuses.find(item=>item.value == status)?.label}</span>
                            </div>
                            <CloseCircleIcon />
                        </button>
                    ))
                }
                {filters.city.length!== 0 &&
                    filters.city.map((item)=>(
                        <button key={item} onClick={()=>handleRemoveCityItem(item)}>
                            <div>
                                <span>Регион</span>
                                <span>{city.find(c=>c.value == item)?.label}</span>
                            </div>
                            <CloseCircleIcon />
                        </button>
                    ))
                }
                <button onClick={()=>resetFilters()}>Очистить</button>
            </FilterTags>
            }

            {deals.data.data.length==0 && <EmptyDeals />}
            {deals.data.data.length!==0 && <SupplierDealsList deals={deals.data.data} />}
            <Pagination 
                perPage={filters.per_page}
                lastPage={deals.data.last_page}
                currentPage={filters.page}
                onPageChange={handlePageChange}
                onPerPageChange={handlePerPageChange}
            />
        </div>
    )
}