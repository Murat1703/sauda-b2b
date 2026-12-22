'use client'
import Tabs from '@/components/shared/ui/Tabs'
import cls from './DealsPageList.module.css'
import { useQueryTab } from '@/components/modules/hooks/useQueryTab';
import { dealTabFilter } from './deals.tabs.config';
import { tabs } from './deals.tabs.config';
import { useDeals } from '@/components/modules/hooks/useDeals';
import FiltersList from '@/app/(dashboard)/suppliers/_components/SupplierItem/_components/FiltersList';
import Pagination from '@/components/shared/ui/Pagination';
import { useRef, useState } from 'react';
import DealsList from './DealsList';
import FilterButton from '@/components/shared/ui/FilterButton';
import { ChevronDropDownIcon, CloseCircleIcon, DeleteIcon, FilterNewIcon, SearchIcon } from '@/components/shared/ui/icons';
import { useDealsFilters } from '@/components/modules/hooks/useDealsFilters';
import { dealsStatuses  } from '@/components/shared/lib/variables';
import FilterTags from '@/app/(dashboard)/suppliers/_components/FilterTags';
import DealsFilterTags from './DealsFilterTags';
import { useSupplier } from '@/components/modules/hooks/useSupplier';
import { useSuppliers } from '@/components/modules/hooks/useSuppliers';
import { useClickOutside } from '@/components/modules/hooks/useClickOutside';
import { formatUniversalDate } from '@/components/shared/lib/date/formatUniversalDate';

export default function DealsPageList(){
    const [page, setPage] = useState(1)
    const [perPage, setPerPage] = useState(10);

    const [searchString, setSearchString] = useState('')
    const [showStatusList, setShowStatusList] = useState(false)
    const [showSuppliersList, setShowSuppliersList] = useState(false);
    const [showDates, setShowDates] = useState(false)

    const { activeTab, setActiveTab } = useQueryTab(
        'all',
        dealTabFilter,
    );

    const {filters, setFilter, resetFilter} = useDealsFilters();

    const statusRef = useRef(null);
    useClickOutside(statusRef, ()=>setShowStatusList(false))
    const supplierRef = useRef(null);
    useClickOutside(supplierRef, ()=>setShowSuppliersList(false))

    const createdFromRef = useRef<HTMLInputElement>(null)
    const createdToRef = useRef<HTMLInputElement>(null)

    const {
        deals: {
            data: deals,
            isLoading,
            isError,
            error
        }
    } = useDeals({
        tab: activeTab,
        per_page: perPage,
        page: page,
        status: filters.status,
        supplier_id: filters.supplier_id,
        created_from: filters.created_from || undefined,
        created_to: filters.created_to || undefined,
        sort: filters.sort,
        q: searchString || undefined       
    })




    const {suppliers} = useSuppliers();
    if( suppliers.isLoading)return <span>Загрузка поставщиков..</span>
    if( suppliers.isError)return <span>{suppliers.error.message}</span>
    if( !suppliers.data)return 

    console.log('suppliers',  suppliers.data?.data)




    const tabsList = tabs.map(tab => ({
        ...tab,
        count: deals?.tabs?.[tab.value] ?? 0
    }));

    console.log('deals', deals)


    if (isLoading) return <span>Загрузка...</span>
    if (isError) return <span>{error.message}</span>
    if (!deals) return


    const handlePerPageChange = (value: number) => {
        setPerPage(value);
        setPage(1);
    };
    
    const handleSearch = (value:string) => {
        setSearchString(value)
    } 
    const handleSortFilter = (value:string) =>{
        if (value == '') {setFilter('sort', 'newest')}
        if (value == 'oldest') {setFilter('sort', 'newest')}
        if (value == 'newest') {setFilter('sort', 'oldest')}
    }

    const handleToShowStatusList = () =>{
        setShowStatusList(true)
    }

    const handleToShowSuppliersList = () =>{
        setShowSuppliersList(true)
    }

    const handleSetStatus = (e:React.MouseEvent<HTMLLIElement>,item:string) =>{
        e.stopPropagation();
        // setStat(prev => [...prev, item])
        const nextStatuses = filters.status?.includes(item)
            ? filters.status.filter(status => status !== item)
            : [...filters.status, item];

        setFilter('status',nextStatuses);
        setShowStatusList(false)
    }

    const handleSetSupplier = (e:React.MouseEvent<HTMLLIElement>,id:number) =>{
        e.stopPropagation();
        const supplierID = filters.supplier_id?.includes(id)
            ? filters.supplier_id.filter(item => item !== id)
            : [...filters.supplier_id, id];
        setFilter('supplier_id',supplierID);
        setShowSuppliersList(false)
    }

    const hasFilter = filters.sort!==''
                    || filters.status.length!==0
                    || filters.supplier_id.length!==0
                    || filters.created_from!==''
                    || filters.created_to!==''
    


    const handleResetFilters = () =>{
        resetFilter('sort', 'status', 'supplier_id', 'created_from', 'created_to')
    }

    const handleShowDates = () =>{
        setShowDates(true)
    }

    const handleShowPicker = () =>{
        createdFromRef.current?.showPicker()
    }
    const handleShowPickerTo = () =>{
        createdToRef.current?.showPicker()
    }


    return(
        <div className={cls.content}>
            <Tabs
                items={tabsList}
                value={activeTab}
                onChange={setActiveTab}
            />
            <FiltersList className={deals.data.length == 0 ? cls.disabled: ''}>
                <div className={cls.filtersContent}>
                    <FilterButton onClick={()=>handleSortFilter(filters.sort?? '')}>
                        <FilterNewIcon />
                        <span>{filters.sort == 'oldest'? 'Сначала старые': 'Сначала новые'}</span>
                    </FilterButton>
                    <FilterButton onClick={handleToShowStatusList}>
                        <span>Статусы</span>
                        <ChevronDropDownIcon />
                        {showStatusList && 
                        <ul className={cls.list} ref={statusRef}>
                            {dealsStatuses.map((status,index)=>(
                                <li key={index} onClick={(e)=>handleSetStatus(e, status.value)}>
                                    {status.label}
                                </li>
                            ))}
                        </ul>
                        }
                    </FilterButton>
                    <FilterButton onClick={handleToShowSuppliersList}>
                        <span>Поставщик</span>
                        <ChevronDropDownIcon />
                        {showSuppliersList && 
                        <ul className={cls.list} ref={supplierRef}>
                            {suppliers.data?.data.map((supplier)=>(
                                <li key={supplier.id} onClick={(e)=>handleSetSupplier(e, supplier.id)}>
                                    {supplier.name}
                                </li>
                            ))}
                        </ul>
                        }
                    </FilterButton>
                    {!showDates && 
                    <FilterButton onClick={handleShowDates}>
                        <span>Период</span>
                        <ChevronDropDownIcon />
                    </FilterButton>
                    }
                    {showDates && 
                    <>
                    <FilterButton onClick={handleShowPicker}>
                        <span>{filters.created_from 
                            ? formatUniversalDate(filters.created_from) 
                            : 'Выберите период от'}
                        </span>
                        <input  
                            ref={createdFromRef} 
                            className={cls.date} 
                            type="date" 
                            value={filters.created_from ? filters.created_from: ''}
                            max={filters.created_to || ''}
                            onChange={(e)=>setFilter('created_from', e.target.value)}
                        />
                    </FilterButton>
                    <FilterButton onClick={handleShowPickerTo}>
                        <span>{filters.created_to 
                            ? formatUniversalDate(filters.created_to) 
                            : 'Выберите период до'}
                        </span>
                        <input  
                            ref={createdToRef} 
                            className={cls.date} 
                            type="date" 
                            min={filters.created_from || ''}
                            value={filters.created_to? filters.created_to : ''}
                            onChange={(e)=>setFilter('created_to', e.target.value)}
                        />
                    </FilterButton>
                    </>
                    }
                </div>
                <div className={cls.filterSearch}>
                    <div className={cls.filterSearchBtn}>
                        <div className={cls.searchBy}>
                            <span>По № сделки</span>
                            <ChevronDropDownIcon />
                        </div>
                        <input 
                            type="text" 
                            placeholder='Поиск' 
                            className={cls.searchInput} 
                            value={searchString} 
                            onChange={(e)=>handleSearch(e.target.value)}
                        />
                        <SearchIcon />
                    </div>
                </div>
            </FiltersList>
            {hasFilter && 
            <DealsFilterTags filters={filters} setFilter={setFilter} onReset={handleResetFilters} suppliers={suppliers.data.data}/>
            }
            <ul className={cls.items}>
                <DealsList dealsData={deals}/>
            </ul>
            <Pagination 
                currentPage={page}
                lastPage={deals.last_page ?? 1}
                perPage={perPage}
                onPageChange={setPage}
                onPerPageChange={handlePerPageChange}
            />
        </div>
    )
}