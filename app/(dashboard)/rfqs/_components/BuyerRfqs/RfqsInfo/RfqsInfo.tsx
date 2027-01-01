'use client'

import Tabs from '@/components/shared/ui/Tabs'
import { MouseEvent, useRef } from 'react'
import cls from './RfqsInfo.module.css'
import { tabs, rfqsFilters } from '../../../rfqs.config'
import { useQueryTab } from '@/components/modules/hooks/useQueryTab'
import { useRfqs } from '@/components/modules/hooks/useRfqs'
import RfqsList from '../RfqsList'
import Pagination from '@/components/shared/ui/Pagination'
import { useState } from 'react'
import { useRfqsFilters } from '@/components/modules/hooks/useRfqsFilters'
import FiltersList from '@/app/(dashboard)/suppliers/_components/SupplierItem/_components/FiltersList'
import FilterButton from '@/components/shared/ui/FilterButton'
import { CalendarIcon, ChevronDropDownIcon, FilterNewIcon, SearchIcon } from '@/components/shared/ui/icons'
import { statuses } from '@/components/shared/lib/variables'
import RfqsFiltersBar from '../RfqsFiltersBar'
import { useObjects } from '@/components/modules/hooks/useObjects'
import { useCategories } from '@/components/modules/hooks/useCategories'
import { findCategoryById } from '@/components/shared/lib/categories/findCategoryById'
import RfqsFiltersListDropDown from '../RfqsFiltersListDropDown'
import { sortByList } from '@/components/shared/lib/variables'
import { formatUniversalDate } from '@/components/shared/lib/date/formatUniversalDate'
import DropDownMenu from '@/components/shared/ui/DropDownMenu/DropDownMenu'
import { searchByList } from '@/components/shared/lib/variables'
import Counter from '@/components/shared/ui/Counter'
export default function RfqsInfo(){

    const [showSearchBy, setShowSearchBy] = useState(false)
    const [searchBy, setSearchBy] = useState<string>('number')
    

    const [showSortBy, setShowSortBy] = useState(false)
    const [sortBy, setSortBy] = useState<string>('newest')

    const [showStatus, setShowStatus] = useState(false);

    const [showObjectsList, setShowObjectsList] = useState(false);


    const [showCategoryList, setShowCategoryList] = useState(false);

    const [showDateInputs, setShowDateInputs] = useState(false)

    const createdFromRef = useRef<HTMLInputElement>(null);
    const createdToRef = useRef<HTMLInputElement>(null);

    const {
        filters,
        setFilter,
        resetFilter
    } = useRfqsFilters();




  const { activeTab, setActiveTab } = useQueryTab(
        'all',
        rfqsFilters,
  );

    const {rfqs} = useRfqs({
        tab: activeTab,
        per_page: filters.per_page,
        page: filters.page,
        sort: filters.sort,
        status: filters.status,
        search_by: filters.search_by,
        created_from: filters.created_from,
        created_to: filters.created_to,
        q: filters.q
    })

    const {objects} = useObjects();
    const {categories} = useCategories();
    

    if (objects.isLoading) return <span>Загрузка обьектов...</span>
    if (objects.isError) return <span>{objects.error.message}</span>
    if (!objects.data) return
    if (categories.isLoading) return <span>Загрузка категорий...</span>
    if (categories.isError) return <span>{categories.error.message}</span>
    if (!categories.data) return
    if (rfqs.isLoading) return <span>Загрузка заявок...</span>
    if (rfqs.isError) return <span>{rfqs.error.message}</span>
    if (!rfqs.data) return

    const rfqsTabs = tabs.map(tab => ({
        ...tab,
        count: rfqs.data.tabs?.[tab.value] ?? 0
    }));
    
    const handleShowSearchBy = () =>{
        setShowSearchBy(true)
    }

    const handleCloseSortBy = () =>{
        setShowSortBy(false)
    }

    const handleSetShowSearchBy = ( item:string) =>{
        setSearchBy(item);
        setFilter('search_by',item);
        setShowSearchBy(false)
    }

    const handleShowSortBy = () => {
        setShowSortBy(true)
    }

    const handleSetSortBy = (item:string) =>{
        setFilter('sort',item);
        setShowSortBy(false)
    }

    const handleShowStatuses = () => {
        setShowStatus(true)
    }
    const handleCloseStatuses = () => {
        setShowStatus(false)
    }

    const handleSetStatus = (item:string) =>{
        const nextStatuses = filters.status.includes(item)
            ? filters.status.filter(status => status !== item)
            : [...filters.status, item];

        setFilter('status',nextStatuses);
        setShowStatus(false)
    }

    const handleResetFilter = () =>{
        resetFilter(
            'sort',
            'status',
            'object_id',
            'category_id',
            'responsible_id',
            'created_from',
            'created_to',
            'q'
        );
        setShowDateInputs(false)
    }

    const handleShowObjectsList = () =>{
        if (!objects.isError && objects.data) {
            setShowObjectsList(true)
        }
    }
    const handleCloseObjectsList = () =>{
        setShowObjectsList(false)
    }

    const handleSetObjectIds = (id:number) =>{
        const object_ids = filters.object_id.includes(id)
            ? filters.object_id.filter(id => id !== id)
            : [...filters.object_id, id];

        setFilter('object_id',object_ids);
        setShowObjectsList(false)
    }

    const handleToShowCategoryList = () =>{
        setShowCategoryList(true)
    }

    const handleToCloseCategoryList = () =>{
        setShowCategoryList(false)
    }

    const handleSetCategoryIds = (id:number) =>{
        const category_ids = filters.category_id.includes(id)
            ? filters.category_id.filter(item => item !== id)
            : [...filters.category_id, id];

        setFilter('category_id',category_ids);
        setShowCategoryList(false)
    }

    const hasFilters =
        !!filters.sort ||
        filters.status.length > 0 ||
        filters.object_id.length > 0 ||
        filters.category_id.length > 0 ||
        filters.responsible_id.length > 0 ||
        !!filters.created_from ||
        !!filters.created_to ;
    
    const handleToShowInputDates = () =>{
        setShowDateInputs(true)
    }

    return(
        <div className={cls.rfqsInfo}>
            <div className={cls.rfqsInfoInner}>
                <Tabs 
                    items={rfqsTabs}
                    value={activeTab}
                    onChange={setActiveTab}
                />
                <div className={cls.filters}>
                    <FiltersList className={rfqs.data.data.length ==0? cls.opacityFilters: ''} >
                        <FilterButton onClick={handleShowSortBy}>
                            <FilterNewIcon />
                            <span>
                                {sortBy == 'newest' && 'Сначала новые'}
                                {sortBy == 'oldest' && 'Сначала старые'}
                                {sortBy == 'deadline' && 'По срокам сдачи'}
                            </span>
                            {showSortBy && 
                            <DropDownMenu 
                                sortByList={sortByList} 
                                setSortBy={handleSetSortBy} 
                                onClose={handleCloseSortBy}
                            />
                            }
                        </FilterButton>
                        <FilterButton onClick={()=>{handleShowStatuses()}}>
                            <span>Статусы</span>
                            {filters.status.length !==0 && <Counter className={cls.counter} value={filters.status.length}/>}
                            <ChevronDropDownIcon />
                            {showStatus &&
                            <DropDownMenu 
                                statuses={statuses} 
                                setStatus={handleSetStatus} 
                                onClose={handleCloseStatuses}
                            />
                            
                            }
                        </FilterButton>
                        <FilterButton onClick={handleShowObjectsList}>
                            <span>Объекты</span>
                            {filters.object_id.length !==0 && <Counter className={cls.counter} value={filters.object_id.length}/>}
                            <ChevronDropDownIcon />
                            {showObjectsList && 
                            <DropDownMenu 
                                objects={objects.data?.data} 
                                selectObjectId={handleSetObjectIds} 
                                onClose={handleCloseObjectsList}
                            />}
                        </FilterButton>
                        <FilterButton onClick={handleToShowCategoryList}>
                            <span>Категория</span>
                            {filters.category_id.length !==0 && <Counter className={cls.counter} value={filters.category_id.length}/>}
                            <ChevronDropDownIcon />
                            {showCategoryList && 
                            <DropDownMenu 
                                categories={categories.data?.categories} 
                                selectCategory={handleSetCategoryIds} 
                                onClose={handleToCloseCategoryList}
                            />}
                        </FilterButton>
                        {!showDateInputs &&
                        <FilterButton onClick={handleToShowInputDates}>
                            <span>Создано</span>
                            <CalendarIcon />
                        </FilterButton>
                        }
                        {showDateInputs &&
                        <>
                        <FilterButton onClick={()=>createdFromRef.current?.showPicker()} className={cls.dateInputWrapper}>
                            <span>{filters.created_from?formatUniversalDate(filters.created_from): 'Выберите дату создания' }</span>
                            <CalendarIcon />
                            <input type='date' ref={createdFromRef} value={filters.created_from} max={filters.created_to || undefined} onChange={(e)=>setFilter('created_from', e.target.value)}/>
                        </FilterButton>
                        <FilterButton className={cls.dateInputWrapper} onClick={()=>createdToRef.current?.showPicker()}>
                            <span>{filters.created_to?formatUniversalDate(filters.created_to): 'Выберите дату дедлайна' }</span>
                            <CalendarIcon />
                            <input 
                                type='date' 
                                ref={createdToRef}
                                value={filters.created_to}
                                min={filters.created_from || undefined} onChange={(e)=>setFilter('created_to', e.target.value)}
                            />
                        </FilterButton>
                        </>
                        }
                    </FiltersList>
                    <button className={cls.searchWrapper} disabled={rfqs.data.data.length ==0}  type='button'>
                        <div onClick={handleShowSearchBy}>
                            <span>{searchBy=='number'? 'По № заявки': 'По названию заявки'}</span>
                            <ChevronDropDownIcon />
                        </div>
                        <div>
                            <input value={filters.q} onChange={(e)=>setFilter('q', e.target.value)}/>
                        </div>
                        <div>
                            <SearchIcon />
                        </div>
                        {showSearchBy && 
                        <DropDownMenu 
                            searchBy={searchByList}
                            selectSearchBy={handleSetShowSearchBy}
                            onClose={()=>setShowSearchBy(false)}
                        />}
                    </button>
                </div>
                {hasFilters && 
                (<RfqsFiltersBar 
                    categories={categories.data}
                    objects={objects.data}
                    onReset={handleResetFilter} 
                    filters={filters} 
                    setFilter={setFilter}
                />)}

                <RfqsList rfqsList={rfqs.data.data}/>
            </div>
            <Pagination 
                currentPage={filters.page}
                lastPage={rfqs?.data.last_page ?? 1}
                perPage={filters.per_page}
                onPageChange={value => setFilter('page', value)}
                onPerPageChange={value => setFilter('per_page', value)}
            />
        </div>
    )
}