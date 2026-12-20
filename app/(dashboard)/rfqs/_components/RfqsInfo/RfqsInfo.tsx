'use client'

import Tabs from '@/components/shared/ui/Tabs'
import cls from './RfqsInfo.module.css'
import { tabs, rfqsFilters } from '../../rfqs.config'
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


export default function RfqsInfo(){

    const [showSearchBy, setShowSearchBy] = useState(false)
    const [searchBy, setSearchBy] = useState<string>('number')

    const [showSortBy, setShowSortBy] = useState(false)
    const [sortBy, setSortBy] = useState<string>('newest')

    const [showStatus, setShowStatus] = useState(false);

    const [showObjectsList, setShowObjectsList] = useState(false);


    const [showCategoryList, setShowCategoryList] = useState(false);

    const {
        filters,
        setFilter,
        resetFilter
    } = useRfqsFilters();

    console.log('filters', filters)

    const [perPage, setPerPage] = useState(10);
    const [page, setPage] = useState(1);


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
        q: filters.q
    })

    const {objects} = useObjects();
    const {categories} = useCategories();

    if (rfqs.isLoading) return <span>Loading...</span>
    if (rfqs.isError) return <span>{rfqs.error.message}</span>
    if (!rfqs.data) return

    const rfqsTabs = tabs.map(tab => ({
        ...tab,
        count: rfqs?.data?.tabs?.[tab.value] ?? 0
    }));
    
    const handleShowSearchBy = () =>{
        setShowSearchBy(true)
    }

    const handleSetShowSearchBy = (e:React.MouseEvent<HTMLLIElement>, item:string) =>{
        e.stopPropagation();
        setSearchBy(item);
        setFilter('search_by',item);
        setShowSearchBy(false)
    }

    const handleShowSortBy = () => {
        setShowSortBy(true)
    }

    const handleSetSortBy = (e:MouseEvent, item:string) =>{
        e.stopPropagation();
        setSortBy(item);
        setFilter('sort',item);
        setShowSortBy(false)
    }

    const handleShowStatuses = () => {
        setShowStatus(true)
    }

    const handleSetStatus = (e:React.MouseEvent<HTMLLIElement>,item:string) =>{
        e.stopPropagation();
        // setStat(prev => [...prev, item])
        const nextStatuses = filters.status.includes(item)
            ? filters.status.filter(status => status !== item)
            : [...filters.status, item];

        setFilter('status',nextStatuses);
        setShowStatus(false)
    }

    const handleResetFilter = () =>{
        resetFilter('status', 'object_id', 'category_id')
    }

    const handleShowObjectsList = () =>{
        if (!objects.isError && objects.data) {
            setShowObjectsList(true)
        }
    }

    const handleSetObjectIds = (e:React.MouseEvent<HTMLLIElement>,id:number) =>{
        e.stopPropagation();
        // setStat(prev => [...prev, item])
        const object_ids = filters.object_id.includes(id)
            ? filters.object_id.filter(id => id !== id)
            : [...filters.object_id, id];

        setFilter('object_id',object_ids);
        setShowObjectsList(false)
    }

    const handleToShowCategoryList = () =>{
        setShowCategoryList(true)
    }

    const handleSetCategoryIds = (e:React.MouseEvent<HTMLLIElement>,id:number) =>{
        e.stopPropagation();
        const category_ids = filters.category_id.includes(id)
            ? filters.category_id.filter(item => item !== id)
            : [...filters.category_id, id];

        setFilter('category_id',category_ids);
        setShowCategoryList(false)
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
                    <FiltersList>
                        <FilterButton onClick={handleShowSortBy}>
                            <FilterNewIcon />
                            <span>
                                {sortBy == 'newest' && 'Сначала новые'}
                                {sortBy == 'oldest' && 'Сначала старые'}
                                {sortBy == 'deadline' && 'По срокам сдачи'}
                            </span>
                            {showSortBy && 
                                <ul className={cls.modalSortBy}>
                                    <li onClick={(e)=>handleSetSortBy(e, 'newest')}>Сначала новые</li>
                                    <li onClick={(e)=>handleSetSortBy(e, 'oldest')}>Сначала старые</li>
                                    <li onClick={(e)=>handleSetSortBy(e, 'deadline')}>По срокам сдачи</li>
                                </ul>
                            }
                        </FilterButton>
                        <FilterButton onClick={(e)=>{handleShowStatuses();e.stopPropagation()}}>
                            <span>Статусы</span>
                            <ChevronDropDownIcon />
                            {showStatus &&
                            <ul className={cls.statusesList}>
                                {statuses.map((
                                    item, index
                                )=>(
                                    <li key={index} onClick={(e)=>handleSetStatus(e, item.value)}>{item.label}</li>
                                ))}
                            </ul>}
                        </FilterButton>
                        <FilterButton onClick={handleShowObjectsList}>
                            <span>Объекты</span>
                            <ChevronDropDownIcon />
                            {showObjectsList && 
                                <ul className={cls.objectsList}>
                                    {objects.data?.data.map((object)=>(
                                        <li key={object.id} onClick={(e)=>handleSetObjectIds(e, object.id)}>{object.name}</li>

                                    ))}
                                </ul>
                            }
                        </FilterButton>
                        <FilterButton onClick={handleToShowCategoryList}>
                            <span>Категория</span>
                            <ChevronDropDownIcon />
                            {showCategoryList && 
                                <ul className={cls.categoriesList}>
                                    {categories.data?.categories.map((cat)=>(
                                        <li key={cat.id} onClick={(e)=>handleSetCategoryIds(e, cat.id)}>{cat.name}</li>

                                    ))}
                                </ul>
                            }
                        </FilterButton>
                        <FilterButton>
                            <span>Создано</span>
                            <CalendarIcon />
                        </FilterButton>
                    </FiltersList>
                    <button className={cls.searchWrapper}  type='button'>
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
                        <ul className={cls.searchByList}>
                            <li onClick={(e)=>handleSetShowSearchBy(e,'number')}>По номеру заявки</li>
                            <li onClick={(e)=>handleSetShowSearchBy(e,'title')}>По наименованию заявки</li>
                        </ul>}
                    </button>
                </div>
                <RfqsFiltersBar onReset={handleResetFilter} filters={filters} setFilter={setFilter}/>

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