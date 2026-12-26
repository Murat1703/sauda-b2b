'use client'
import Title from '@/components/shared/ui/Title'
import cls from './SupplierResponsesContent.module.css'
import { useSupplierResponses } from '@/components/modules/hooks/useResponses'
import { useQueryTab } from '@/components/modules/hooks/useQueryTab'
import { supplierResponsesTabs, tabs } from './responses.tabs.config'
import Tabs from '@/components/shared/ui/Tabs'
import {  Fragment, useRef, useState } from 'react'
import { useSupplierResponsesFilter } from '@/components/modules/hooks/useSupplierResponsesFilter'
import FiltersList from '@/app/(dashboard)/suppliers/_components/SupplierItem/_components/FiltersList'
import FilterButton from '@/components/shared/ui/FilterButton'
import { AllFiltersIcon, ChevronDropDownIcon, CloseCircleIcon, FilterNewIcon, SearchIcon } from '@/components/shared/ui/icons'
import SupplierResponsesList from '../SupplierResponsesList'
import Pagination from '@/components/shared/ui/Pagination'
import { useClickOutside } from '@/components/modules/hooks/useClickOutside'
import { useDictionaries } from '@/components/modules/hooks/useDictionaries'
import FilterTags from '@/app/(dashboard)/suppliers/_components/FilterTags'
import { statuses, responses_statuses } from '@/components/shared/lib/variables'
import { Category } from '@/components/modules/types/responses.types'

export default function SupplierResponsesContent(){
    const { activeTab, setActiveTab } = useQueryTab(
            'active',
            supplierResponsesTabs,
    );

    const {filters, setFilter, resetFilters} = useSupplierResponsesFilter()

    const {dictionaries} = useDictionaries();


    const {responses} = useSupplierResponses({
        per_page: filters.per_page,
        page: filters.page,
        tab: activeTab, 
        q: filters.q,
        sort: filters.sort,
        status: filters.status,
        rfq_status: filters.rfq_status,
        category_id: filters.category_id
    });

    const [showSorList, setShowSortList] = useState(false);
    const sortListRef = useRef<HTMLUListElement>(null)
    useClickOutside(sortListRef, ()=>setShowSortList(false))
    const handleShowSortList = () =>{
        setShowSortList(true)
    }
    const handleSelectSort = (e:React.MouseEvent<HTMLLIElement>, value:string)=>{
        e.stopPropagation();
        setFilter('sort', value);
        setShowSortList(false)
    }
    const handleDeleteSort = ()=>{
        setFilter('sort', '');
    }

    const [showCategoryList, setShowCategoryList] = useState(false);
    const categoryListRef = useRef<HTMLUListElement>(null)
    useClickOutside(categoryListRef, ()=>setShowCategoryList(false))
    const handleShowCategoryList = () =>{
        setShowCategoryList(true)
    }
    const handleSelectCategoryID = (e:React.MouseEvent<HTMLLIElement>, id:number)=>{
        e.stopPropagation();
        const category_ids = filters.category_id ?? [];

        const nextIDs = category_ids.includes(id)
            ? category_ids.filter(item => item !== id)
            : [...category_ids, id];

        setFilter('category_id', nextIDs)
        setShowCategoryList(false)

    }
    const handleRemoveCategoryId = (id:number) => {
        setFilter(
            'category_id',
            filters.category_id.filter(item => item !== id)
        );
    };

    function findCategory(
        categories: Category[],
        id: number
    ): Category | undefined {
        for (const category of categories) {
            if (category.id === id) {
                return category;
            }

            if (category.children?.length) {
                const found = findCategory(category.children, id);

                if (found) return found;
            }
        }

        return undefined;
    }

    const [showRfqStatusesList, setShowRfqStatusesList] = useState(false);
    const rfqStatusesListRef = useRef<HTMLUListElement>(null)
    useClickOutside(rfqStatusesListRef, ()=>setShowRfqStatusesList(false))
    const handleShowRfqStatuses = () =>{
        setShowRfqStatusesList(true)
    }
    const handleSelectRfqStatus = (e:React.MouseEvent<HTMLLIElement>, rfq_status:string)=>{
        e.stopPropagation();
        const rfq_statuses = filters.rfq_status ?? [];

        const nextRfqStatuses = rfq_statuses.includes(rfq_status)
            ? rfq_statuses.filter(item => item !== rfq_status)
            : [...rfq_statuses, rfq_status];

        setFilter('rfq_status', nextRfqStatuses)
        setShowRfqStatusesList(false)

    }
    const handleRemoveRfqStatus = (stat:string) => {
        setFilter(
            'rfq_status',
            filters.rfq_status.filter(item => item !== stat)
        );
    };

    const [showReponsesStatus, setShowResponsesStatus] = useState(false);
    const responsesStatusRef = useRef<HTMLUListElement>(null)
    useClickOutside(responsesStatusRef, ()=>setShowResponsesStatus(false))
    const handleShowReponsesStatus = () =>{
        setShowResponsesStatus(true)
    }
    const handleSelectResponseStatus = (e:React.MouseEvent<HTMLLIElement>, status:string)=>{
        e.stopPropagation();
        const statuses = filters.status ?? [];

        const nextStatuses = statuses.includes(status)
            ? statuses.filter(item => item !== status)
            : [...statuses, status];

        setFilter('status', nextStatuses)
        setShowResponsesStatus(false)

    }
    const handleRemoveResponseStatus = (stat:string) => {
        setFilter(
            'status',
            filters.status.filter(item => item !== stat)
        );
    };

    
    const handleChangePerPage = (page:number) =>{
        setFilter('per_page', page);
    }

    const handleChangePage = (page:number) =>{
        setFilter('page', page)
    }



    
 
    if (dictionaries.isLoading) return <span>Загрузка...</span>
    if (dictionaries.isError) return <span>{dictionaries.error.message}</span>
    if (!dictionaries.data) return
 
    if (responses.isLoading) return <span>Загрузка...</span>
    if (responses.isError) return <span>{responses.error.message}</span>
    if (!responses.data) return
    const catList = dictionaries.data.categories

    console.log(dictionaries.data)

    const hasFilter = filters.sort!=='' || filters.category_id.length > 0 || filters.rfq_status.length > 0 || filters.status.length > 0
    return(
        <div className={cls.content}>
            <Title as='h3' size='xl'>Отклики</Title>
            <div className={cls.contentInner}>
                <Tabs 
                    items={tabs}
                    value={activeTab}
                    onChange={setActiveTab}
                />
                <FiltersList>
                    <div className={cls.filtersLeft}>
                        <FilterButton onClick={handleShowSortList}>
                            <FilterNewIcon />
                            <span>Новые</span>
                            {showSorList && 
                            <ul className={cls.dropDown} ref={sortListRef}>
                                <li onClick={(e)=>handleSelectSort(e,'newest')}>Сначала новые</li>
                                <li onClick={(e)=>handleSelectSort(e,'oldest')}>Сначала старые</li>
                            </ul>}
                        </FilterButton>
                        <FilterButton onClick={handleShowCategoryList}>
                            <span>Категория</span>
                            <ChevronDropDownIcon />
                            {showCategoryList && 
                            <ul className={cls.dropDown} ref={categoryListRef}>
                                {dictionaries.data.categories.map((item)=>
                                <Fragment key={item.id}>
                                    <li key={item.id} onClick={(e)=>handleSelectCategoryID(e, item.id)}>
                                        {item.name}
                                    </li>
                                    {item.children && 
                                        item.children.map((children)=>(
                                            <li key={children.id} onClick={(e)=>handleSelectCategoryID(e, children.id)}>
                                                {children.name}
                                            </li>
                                        ))
                                    }
                                </Fragment>
                                )}
                            </ul>}
                        </FilterButton>
                        <FilterButton onClick={handleShowRfqStatuses}>
                            <span>Статус заявки</span>
                            <ChevronDropDownIcon />
                            {showRfqStatusesList && 
                            <ul ref={rfqStatusesListRef} className={cls.dropDown}>
                                {statuses.map((status)=>(
                                    <li key={status.value} onClick={(e)=>handleSelectRfqStatus(e, status.value)}>
                                        {status.label}
                                    </li>
                                ))}
                            </ul>
                            }
                        </FilterButton>
                        <FilterButton onClick={handleShowReponsesStatus}>
                            <span>Статус отклика</span>
                            <ChevronDropDownIcon />
                            {showReponsesStatus && 
                            <ul ref={responsesStatusRef} className={cls.dropDown}>
                                {responses_statuses.map((status)=>(
                                    <li key={status.value} onClick={(e)=>handleSelectResponseStatus(e, status.value)}>
                                        {status.label}
                                    </li>
                                ))}
                            </ul>
                            }
                        </FilterButton>
                        <FilterButton>
                            <AllFiltersIcon />
                            <span>Все фильтры</span>
                        </FilterButton>
                    </div>
                    <div className={cls.filtersRight}>
                        <div className={cls.searchBy}>
                            <span>По № заявки</span>
                            <ChevronDropDownIcon />
                        </div>
                        <input 
                            placeholder='Поиск' 
                            value={filters.q ?? ''} 
                            onChange={(e)=>setFilter('q', e.target.value)}
                        />
                        <SearchIcon />
                    </div>

                </FiltersList>
                {hasFilter && 
                <FilterTags>
                    {filters.sort && 
                    <button onClick={handleDeleteSort}>
                        <div>
                            <span>Сортировать:</span>
                            <span>
                                {filters.sort == 'newest' && 'Сначала новые'}
                                {filters.sort == 'oldest' && 'Сначала старые'}
                            </span>
                        </div>
                        <CloseCircleIcon />
                    </button>
                    }
                    {filters.category_id && 
                        filters.category_id.map((cat)=>(
                            <button key={cat} onClick={()=>handleRemoveCategoryId(cat)}>
                                <div>
                                    <span>Категория</span>
                                    <span>{findCategory(catList, cat)?.name}</span>
                                </div>
                                <CloseCircleIcon />
                            </button>
                        ))
                    }
                    {filters.rfq_status && 
                        filters.rfq_status.map((stat)=>(
                            <button key={stat} onClick={()=>handleRemoveRfqStatus(stat)}>
                                <div>
                                    <span>Статус</span>
                                    <span>{statuses.find(item=>item.value == stat)?.label}</span>
                                </div>
                                <CloseCircleIcon />
                            </button>
                        ))
                    }
                    {filters.status && 
                        filters.status.map((stat)=>(
                            <button key={stat} onClick={()=>handleRemoveResponseStatus(stat)}>
                                <div>
                                    <span>Статус</span>
                                    <span>{responses_statuses.find(item=>item.value == stat)?.label}</span>
                                </div>
                                <CloseCircleIcon />
                            </button>
                        ))
                    }
                    <button onClick={()=>resetFilters()}>Очистить</button>
                </FilterTags>
                }

                <SupplierResponsesList responses={responses.data.data}/>
                <Pagination 
                    currentPage={filters.page}
                    perPage={filters.per_page}
                    lastPage={responses.data.last_page}
                    onPageChange={handleChangePage}
                    onPerPageChange={handleChangePerPage}
                />
            </div>
        </div>
    )
}