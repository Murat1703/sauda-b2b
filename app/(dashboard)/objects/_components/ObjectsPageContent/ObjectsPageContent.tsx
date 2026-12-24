'use client'
import Title from '@/components/shared/ui/Title'
import cls from './ObjectsPageContent.module.css'
import Button from '@/components/shared/ui/Button'
import { CalendarIcon, ChevronDropDownIcon, CloseCircleIcon, FilterNewIcon, PlusIcon, SearchIcon } from '@/components/shared/ui/icons'
import FiltersList from '@/app/(dashboard)/suppliers/_components/SupplierItem/_components/FiltersList'
import FilterButton from '@/components/shared/ui/FilterButton'
import { useObjects } from '@/components/modules/hooks/useObjects'
import ObjectsList from '../ObjectsList'
import { useRef, useState } from 'react'
import Pagination from '@/components/shared/ui/Pagination'
import ObjectItemModal from '../ObjectItemModal'
import { useObjectsFilters } from '@/components/modules/hooks/useObjectsFilters'
import { useClickOutside } from '@/components/modules/hooks/useClickOutside'
import { useDictionaries } from '@/components/modules/hooks/useDictionaries'
import FilterTags from '@/app/(dashboard)/suppliers/_components/FilterTags'
import { formatUniversalDate } from '@/components/shared/lib/date/formatUniversalDate'

export default function ObjectsPageContent(){

    const {filters, setFilter, resetFilters} = useObjectsFilters();

    const sortListRef = useRef<HTMLUListElement>(null)
    const typeListRef = useRef<HTMLUListElement>(null);
    const statusListRef = useRef<HTMLUListElement>(null)
    const dateRef = useRef<HTMLInputElement>(null)

    const [showModal, setShowModal] = useState(false);
    const [showSort, setShowSort] = useState(false);
    const [showType, setShowType]= useState(false);
    const [showStatus, setShowStatus]= useState(false);
    useClickOutside(sortListRef, ()=>setShowSort(false))
    useClickOutside(typeListRef, ()=>setShowType(false))
    useClickOutside(statusListRef, ()=>setShowStatus(false))

    const {dictionaries} = useDictionaries();

    const {objects} = useObjects(
        {
            per_page: filters.per_page,
            page: filters.page, 
            sort: filters.sort,
            type: filters.type,
            status: filters.status,
            created_from: filters.created_from,
            q: filters.q           
        }
    );

    if (objects.isLoading) return <span>Загрузка...</span>
    if (objects.isError) return <span>Ошибка</span>
    if (!objects.data) return 

    if (dictionaries.isLoading) return <span>Загрузка...</span>
    if (dictionaries.isError) return <span>Ошибка</span>
    if (!dictionaries.data) return 

    console.log(objects.data)
    console.log(dictionaries.data)

    const handlePerPageChange = (value: number) => {
        setFilter('per_page', value)
        setFilter('page', 1)
    };
    const handlePageChange = (value: number) => {
        setFilter('page', value)
    };

    const handleSetSortFilter = () =>{
        setShowSort(true);
    } 

    const handleSetSort = (e:React.MouseEvent<HTMLLIElement>,value:string) =>{
        e.stopPropagation();
        setFilter('sort', value);
        setShowSort(false)
    }

    const handleSetShowTypes = () =>{
        setShowType(true);
    } 

    const handleSetType = (e:React.MouseEvent<HTMLLIElement>,value:string) =>{
        e.stopPropagation();
        const types = filters.type ?? [];

        const nextTypes = types.includes(value)
            ? types.filter(item => item !== value)
            : [...types, value];

        setFilter('type', nextTypes);
        setShowType(false)
    }

    const handleRemoveType = (value:string) => {
        setFilter(
            'type',
            filters.type.filter(item => item !== value)
        );
    };

    const handleSetShowStatuses = () =>{
        setShowStatus(true)
    }

    const handleSetStatus = (e:React.MouseEvent<HTMLLIElement>,value:string) =>{
        e.stopPropagation();
        const statuses = filters.status ?? [];

        const nextStatuses = statuses.includes(value)
            ? statuses.filter(item => item !== value)
            : [...statuses, value];

        setFilter('status', nextStatuses);
        setShowStatus(false)
    }
    const handleRemoveStatus = (value:string) => {
        setFilter(
            'status',
            filters.status.filter(item => item !== value)
        );
    };

    const handleSetSearch = (value: string)=>(
        setFilter('q', value)
    ) 

    const handleShowDate = () => {
        dateRef.current?.showPicker();
    }


    const handleShowModal = ()=>{
        setShowModal(true)
    }
    const handleCloseModal = ()=>{
        setShowModal(false)
    }

    console.log('modal', showModal)

    const hasFilter =  Boolean(filters.sort) ||
        filters.type.length > 0 ||
        filters.status.length > 0 ||
        filters.created_from!=='' 

    return(
        <>
        <div className={cls.content}>
            <div className={cls.titleBlock}>
                <Title as='h1' size='xl'>Объекты</Title>
                <Button onClick={()=>setShowModal(true)}>
                    <PlusIcon />
                    <span>Добавить объект</span>
                </Button>
            </div>
            <div className={cls.list}>
                <FiltersList className={cls.filters}>
                    <div>
                        <FilterButton onClick={handleSetSortFilter}>
                            <FilterNewIcon />
                            <span>
                                {!filters.sort && 'Сначала новые'}
                                {filters.sort == 'newest'&& 'Сначала новые'}
                                {filters.sort == 'oldest'&& 'Сначала старые'}
                                {filters.sort == 'name'&& 'По наименованию'}
                            </span>
                            {showSort && 
                            <ul className={cls.dropDown} ref={sortListRef}>
                                <li onClick={(e)=>handleSetSort(e,'newest')}>Сначала новые</li>
                                <li onClick={(e)=>handleSetSort(e,'oldest')}>Сначала старые</li>
                                <li onClick={(e)=>handleSetSort(e,'name')}>Сортировка по наименованию</li>
                            </ul>
                            }
                        </FilterButton>
                        <FilterButton onClick={handleSetShowTypes}>                            
                            <span>Тип</span>
                            <ChevronDropDownIcon/>
                            {showType && 
                            <ul className={cls.dropDown} ref={typeListRef}>
                                {dictionaries.data.object_types.map((item)=>(
                                    <li key={item.value} onClick={(e)=>handleSetType(e, item.value)}>
                                        {item.label}
                                    </li>
                                ))}
                            </ul>
                            }
                        </FilterButton>
                        <FilterButton onClick={handleSetShowStatuses}>                            
                            <span>Статус</span>
                            <ChevronDropDownIcon/>
                            {showStatus && 
                            <ul className={cls.dropDown} ref={sortListRef}>
                                <li onClick={(e)=>handleSetStatus(e,'active')}>Активные</li>
                                <li onClick={(e)=>handleSetStatus(e,'archived')}>Архивные</li>
                            </ul>
                            }
                        </FilterButton>
                        <FilterButton onClick={handleShowDate}>                            
                            <span>{filters.created_from ? formatUniversalDate(filters.created_from): 'Создано'}</span>
                            <CalendarIcon/>
                            <input type='date' className={cls.dateInput} ref={dateRef} onChange={(e)=>setFilter('created_from', e.target.value)}/>
                        </FilterButton>
                    </div>
                    <div className={cls.searchBlock}>
                        <div>
                            <span>По названию</span>
                            <ChevronDropDownIcon />
                        </div>
                        <input placeholder='Найти' value={filters.q ?? ''} onChange={(e)=>handleSetSearch(e.target.value)}/>
                        <SearchIcon />
                    </div>
                </FiltersList>
                {hasFilter && 
                <FilterTags>
                    {filters.sort && 
                        <button onClick={()=>setFilter('sort', '')}>
                            <div>
                                <span>Сортировка:</span>
                                <span>
                                    {filters.sort == 'newest'&& 'Сначала новые'}
                                    {filters.sort == 'oldest'&& 'Сначала старые'}
                                    {filters.sort == 'name'&& 'По наименованию'}
                                </span>
                            </div>
                            <CloseCircleIcon />
                        </button>
                    }
                    {filters.type && 
                        filters.type.map((type)=>(
                        <button key={type} onClick={()=>handleRemoveType(type)}>
                            <div>
                                <span>Тип объекта:</span>
                                <span>
                                    {dictionaries.data.object_types.find(item=> item.value == type)?.label}
                                </span>
                            </div>
                            <CloseCircleIcon />
                        </button>
                        ))
                    }
                    {filters.status && 
                        filters.status.map((status)=>(
                        <button key={status} onClick={()=>handleRemoveStatus(status)}>
                            <div>
                                <span>Статус:</span>
                                <span>
                                    {status == 'active'&& 'Активные'}
                                    {status == 'archived'&& 'Архивные'}
                                </span>
                            </div>
                            <CloseCircleIcon />
                        </button>
                        ))
                    }
                    {filters.created_from && 
                        <button onClick={()=>setFilter('created_from', '')}>
                            <div>
                                <span>Дата создания:</span>
                                <span>
                                    {formatUniversalDate(filters.created_from)}
                                </span>
                            </div>
                            <CloseCircleIcon />
                        </button>
                    }
                    <button onClick={()=>resetFilters()}>Очистить</button>
                </FilterTags>
                }
                <ObjectsList types={dictionaries.data.object_types} objects={objects.data.data}/>
            </div>
            <Pagination 
                currentPage={filters.page}
                lastPage={objects.data.last_page ?? 1}
                perPage={filters.per_page}
                onPageChange={handlePageChange}
                onPerPageChange={handlePerPageChange}
            />
        </div>
        {showModal==true && <ObjectItemModal types={dictionaries.data.object_types} onClose={handleCloseModal}/>}
        </>
    )
}