'use client'

import Title from '@/components/shared/ui/Title'
import cls from './MembersPageContent.module.css'
import Button from '@/components/shared/ui/Button'
import { CalendarIcon, ChevronDropDownIcon, CloseCircleIcon, FilterNewIcon, PlusIcon, SearchIcon } from '@/components/shared/ui/icons'
import FiltersList from '@/app/(dashboard)/suppliers/_components/SupplierItem/_components/FiltersList'
import MembersPageList from '../MembersPageList'
import { useMembers } from '@/components/modules/hooks/useMembers'
import { useMembersFilters } from '@/components/modules/hooks/useMembersFilters'
import { useRef, useState } from 'react'
import { useClickOutside } from '@/components/modules/hooks/useClickOutside'
import FilterTags from '@/app/(dashboard)/suppliers/_components/FilterTags'
import { useDictionaries } from '@/components/modules/hooks/useDictionaries'
import { useObjects } from '@/components/modules/hooks/useObjects'
import Pagination from '@/components/shared/ui/Pagination'
import { formatUniversalDate } from '@/components/shared/lib/date/formatUniversalDate'
import MembersPageModal from '../MembersPageModal'

export default function MembersPageContent () {

    const {dictionaries} = useDictionaries();
    const {objects} = useObjects();

    const {filters, setFilter, resetFilters} = useMembersFilters();

    const {members} = useMembers({
        per_page: filters.per_page,
        page: filters.page,
        status: filters.status  || undefined,
        role: filters.role || undefined,
        created_from: filters.created_from || undefined,
        sort: filters.sort  || undefined,
        q: filters.q  || undefined,
        object_id: filters.object_id 
    }
    );

    const [showSort, setShowSort] = useState(false)
    const sortRef = useRef<HTMLUListElement>(null)
    useClickOutside(sortRef, ()=>setShowSort(false));

    const [showRoles, setShowRoles] = useState(false)
    const rolesRef = useRef<HTMLUListElement>(null)
    useClickOutside(rolesRef, ()=>setShowRoles(false));

    const [showObjects, setShowObjects] = useState(false)
    const objectsRef = useRef<HTMLUListElement>(null)
    useClickOutside(objectsRef, ()=>setShowObjects(false));

    const [showStatusList, setShowStatusList] = useState(false)
    const statusListRef = useRef<HTMLUListElement>(null)
    useClickOutside(statusListRef, ()=>setShowStatusList(false));

    const [showCreatedDate, setShowCreatedDate] = useState(false)
    const dateRef = useRef<HTMLInputElement>(null)

    const [showModal, setShowModal] = useState(false)

    if (members.isLoading) return <span>Загрузка...</span>
    if (members.isError) return <span>{members.error.message}</span>
    if (!members.data) return 
    if (dictionaries.isLoading) return <span>Загрузка...</span>
    if (dictionaries.isError) return <span>{dictionaries.error.message}</span>
    if (!dictionaries.data) return 
    if (objects.isLoading) return <span>Загрузка...</span>
    if (objects.isError) return <span>{objects.error.message}</span>
    if (!objects.data) return 
    console.log(objects.data)

    const handleShowSort = () =>{
        setShowSort(true)
    }

    const handleSetSort = (e:React.MouseEvent<HTMLLIElement>,value:string) =>{
        e.stopPropagation();
        setFilter('sort', value)
        setShowSort(false)
    }
    const handleResetSort = () =>{
        setFilter('sort', '')
    }

    const handleSetShowRoles = () =>{
        setShowRoles(true)
    }
    const handleSetRole = (e:React.MouseEvent<HTMLLIElement>,value:string) =>{
        e.stopPropagation();
        const roles = filters.role ?? [];

        const nextRoles = roles.includes(value)
            ? roles.filter(item => item !== value)
            : [...roles, value];

        setFilter('role', nextRoles)
        setShowRoles(false)
    }
    const handleRemoveRole = (value:string) => {
        setFilter(
            'role',
            filters.role.filter(item => item !== value)
        );
    };
    

    const handleSetShowObjects = () =>{
        setShowObjects(true)
    }
    const handleSetObject = (e:React.MouseEvent<HTMLLIElement>,id:number) =>{
        e.stopPropagation();
        const object_ids = filters.object_id ?? [];

        const nextIDs = object_ids.includes(id)
            ? object_ids.filter(item => item !== id)
            : [...object_ids, id];

        setFilter('object_id', nextIDs)
        setShowObjects(false)
    }
    const handleRemoveObjectId = (id:number) => {
        setFilter(
            'object_id',
            filters.object_id.filter(item => item !== id)
        );
    };

    const handleShowStatusesList = () =>{
        setShowStatusList(true)
    }
    const handleSetStatus = (e:React.MouseEvent<HTMLLIElement>,item:string) =>{
        e.stopPropagation();
        const statuses = filters.status ?? [];

        const nextStatuses = statuses.includes(item)
            ? statuses.filter(item => item !== item)
            : [...statuses, item];

        setFilter('status', nextStatuses)
        setShowStatusList(false)
    }
    const handleRemoveStatusItem = (value:string) => {
        setFilter(
            'status',
            filters.status.filter(item => item !== value)
        );
    };

    const handleToShowCreatedDate = () =>{
        dateRef.current?.showPicker()
    }
    const handleToRemoveCreatedFromDate = () =>{
        setFilter('created_from', '')
    }


    const handlePageChange  = (page:number) =>{
        setFilter('page', page)
    }
    const handlePerPageChange = (count:number) =>{
        setFilter('per_page', count)
    }

    
    const handleToShowModal = () =>{
        setShowModal(true);
    }
    const handleToCloseModal = () =>{
        setShowModal(false);
    }

    const hasFilter =  Boolean(filters.sort) ||
        filters.role.length > 0 ||
        filters.object_id.length > 0 ||
        filters.status.length > 0 ||
        filters.created_from!=='' 

    return(
        <div className={cls.pageContent}>
            <div className={cls.titleBlock}> 
                <Title as='h1' size='xl'>
                    Сотрудники и роли
                </Title>
                <Button onClick={handleToShowModal}>
                    <PlusIcon />
                    <span>Добавить сотрудника</span>
                </Button>
            </div>
            <div className={cls.membersContent}>
                <FiltersList className={cls.filters}>
                    <div className={cls.left}>
                        <button onClick={handleShowSort}>
                            <FilterNewIcon/>
                            <span>Сначала новые</span>
                            {showSort && 
                            <ul className={cls.dropdown} ref={sortRef}>
                                <li onClick={(e)=>handleSetSort(e, 'newest')}>Сначала новые</li>
                                <li onClick={(e)=>handleSetSort(e, 'oldest')}>Сначала старые</li>
                                <li onClick={(e)=>handleSetSort(e, 'name')}>По имени</li>
                            </ul>}
                        </button>
                        <button onClick={handleSetShowRoles}>
                            <span>Роль</span>
                            <ChevronDropDownIcon />
                            {showRoles && 
                            <ul className={cls.dropdown} ref={rolesRef}>
                                {dictionaries.data.roles.map((item)=>(
                                    <li key={item.value} onClick={(e)=>handleSetRole(e, item.value)}>
                                        {item.label}
                                    </li>
                                ))}
                            </ul>}
                        </button>
                        <button onClick={handleSetShowObjects}>
                            <span>Объекты</span>
                            <ChevronDropDownIcon />
                            {showObjects && 
                            <ul className={cls.dropdown} ref={objectsRef}>
                                {objects.data.data.map((obj)=>(
                                    <li key={obj.id} onClick={(e)=>handleSetObject(e, obj.id)}>
                                        {obj.display_name}
                                    </li>
                                ))}
                            </ul>}
                        </button>
                        <button onClick={handleShowStatusesList}>
                            <span>Статус</span>
                            <ChevronDropDownIcon />
                            {showStatusList && 
                            <ul ref={statusListRef} className={cls.dropdown}>
                                <li onClick={(e)=>handleSetStatus(e, 'active')}>Активные</li>
                                <li onClick={(e)=>handleSetStatus(e, 'blocked')}>Заблокированные</li>
                            </ul>}
                        </button>
                        <button onClick={handleToShowCreatedDate}>
                            <span>Создан</span>
                            <CalendarIcon />
                            <input type='date' className={cls.date} ref={dateRef} onChange={(e)=>setFilter('created_from', e.target.value)}/>
                        </button>

                    </div>
                    <div className={cls.search}>
                        <div className={cls.searchBy}>
                            <span>По ФИО</span>
                            <ChevronDropDownIcon />
                        </div>
                        <input placeholder='Поиск' onChange={(e)=>setFilter('q', e.target.value)}/>
                        <SearchIcon />
                    </div>
                </FiltersList>
                {hasFilter && 
                <FilterTags>
                    {filters.sort&& 
                        <button onClick={handleResetSort}>
                            <div>
                                <span>Сортировать:</span>
                                <span>
                                    {filters.sort == 'newest' && 'Сначала новые'}
                                    {filters.sort == 'oldest' && 'Сначала старые'}
                                    {filters.sort == 'name' && 'По имени'}
                                </span>
                            </div>
                            <CloseCircleIcon />
                        </button>
                    }
                    {filters.role &&
                        filters.role.map((role)=>(
                            <button key={role} onClick={()=>handleRemoveRole(role)}>
                                <div>
                                    <span>Роль:</span>
                                    <span>
                                        {dictionaries.data.roles.find(item=>item.value===role)?.label}
                                    </span>
                                </div>
                                <CloseCircleIcon />
                            </button>
                        )) 
                    }
                    {filters.object_id &&
                        filters.object_id.map((obj)=>(
                            <button key={obj} onClick={()=>handleRemoveObjectId(obj)}>
                                <div>
                                    <span>Объект:</span>
                                    <span>
                                        {objects.data.data.find(item=>item.id===obj)?.display_name}
                                    </span>
                                </div>
                                <CloseCircleIcon />
                            </button>
                        )) 
                    }
                    {filters.status &&
                        filters.status.map((status)=>(
                            <button key={status} onClick={()=>handleRemoveStatusItem(status)}>
                                <div>
                                    <span>Статус:</span>
                                    <span>
                                        {status == 'active' && 'Активные'}
                                        {status == 'blocked' && 'Заблокированные'}
                                    </span>
                                </div>
                                <CloseCircleIcon />
                            </button>
                        )) 
                    }
                    {filters.created_from&& 
                        <button onClick={handleToRemoveCreatedFromDate}>
                            <div>
                                <span>Дата создания:</span>
                                <span>
                                    {formatUniversalDate(filters.created_from)}
                                </span>
                            </div>
                            <CloseCircleIcon />
                        </button>
                    }
                    <button onClick={()=>resetFilters()}>
                        Очистить
                    </button>
                </FilterTags>}
                <MembersPageList members={members.data.data}/>
            </div>
            <Pagination 
                currentPage={filters.page}
                lastPage={members.data.last_page ?? 1}
                perPage={filters.per_page}
                onPageChange={handlePageChange}
                onPerPageChange={handlePerPageChange}            
            />
            {showModal && <MembersPageModal onClose={handleToCloseModal}/>}
            
        </div>
    )
}