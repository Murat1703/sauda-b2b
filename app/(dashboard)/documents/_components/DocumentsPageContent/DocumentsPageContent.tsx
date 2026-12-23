'use client'
import Title from '@/components/shared/ui/Title'
import cls from './DocumentsPageContent.module.css'
import { useDocuments } from '@/components/modules/hooks/useDocuments'
import DocumentsList from '../DocumentsList/DocumentsList';
import Pagination from '@/components/shared/ui/Pagination';
import FiltersList from '@/app/(dashboard)/suppliers/_components/SupplierItem/_components/FiltersList';
import FilterButton from '@/components/shared/ui/FilterButton';
import { CalendarIcon, ChevronDropDownIcon, CloseCircleIcon, FilterNewIcon, SearchIcon } from '@/components/shared/ui/icons';
import { useDocumentsFilters } from '@/components/modules/hooks/useDocumentsFilters';
import { useDictionaries } from '@/components/modules/hooks/useDictionaries';
import { useRef, useState } from 'react';
import { useClickOutside } from '@/components/modules/hooks/useClickOutside';
import FilterTags from '@/app/(dashboard)/suppliers/_components/FilterTags';
import { useSuppliers } from '@/components/modules/hooks/useSuppliers';
import { formatUniversalDate } from '@/components/shared/lib/date/formatUniversalDate';

export default function DocumentsPageContent(){

    const {filters, setFilter,  resetFilters} = useDocumentsFilters();
    const {documents} = useDocuments({
        ...filters
    });
    const {dictionaries} = useDictionaries();
    const {suppliers} = useSuppliers();
    const documentTypesListRef = useRef<HTMLUListElement>(null) 
    const [showDocumentTypes, setShowDocumentTypes] = useState(false)

    const suppliersListRef = useRef<HTMLUListElement>(null) 
    const [showSuppliers, setShowSuppliers] = useState(false)
    useClickOutside(documentTypesListRef, ()=>setShowDocumentTypes(false))
    useClickOutside(suppliersListRef, ()=>setShowSuppliers(false))
    const inputRef = useRef<HTMLInputElement>(null) 

    if (documents.isError) return <span>Ошибка</span>
    if (documents.isLoading) return <span>Загрузка</span>
    if (!documents.data) return
    if (dictionaries.isError) return <span>Ошибка</span>
    if (dictionaries.isLoading) return <span>Загрузка</span>
    if (!dictionaries.data) return
    if (suppliers.isError) return <span>Ошибка</span>
    if (suppliers.isLoading) return <span>Загрузка</span>
    if (!suppliers.data) return

    const handlePerPageChange = (value: number) => {
        setFilter('per_page', value);
    };
    const handlePageChange = (value: number) => {
        setFilter('page', value);
    };

    const handleSetSortFilter = (value:string) =>{
        if (!value) setFilter('sort', 'newest');
        if (value == 'newest') setFilter('sort', 'oldest')
        if (value == 'oldest') setFilter('sort', 'newest')
    } 

    const handleShowDocumentTypes = () =>{
        setShowDocumentTypes(true)
    }
    const handleSetDocumentType = (e:React.MouseEvent<HTMLLIElement>, value:string) =>{
        e.stopPropagation();
        const types = filters.type ?? [];

        const nextTypes = types.includes(value)
            ? types.filter(item => item !== value)
            : [...types, value];

        setFilter('type', nextTypes);

        setShowDocumentTypes(false)
    }
    const handleRemoveDocumentType = (value: string) => {
        setFilter(
            'type',
            filters.type.filter(item => item !== value)
        );
    };

    const handleShowSuppliers = () =>{
        setShowSuppliers(true)
    }
    const handleSetSupplierID = (e:React.MouseEvent<HTMLLIElement>, id:number) =>{
        e.stopPropagation();
        const ids = filters.supplier_id ?? [];

        const supplierIDs = ids.includes(id)
            ? ids.filter(item => item !== id)
            : [...ids, id];

        setFilter('supplier_id', supplierIDs);

        setShowSuppliers(false)
    }
    const handleRemoveSupplierId = (id: number) => {
        setFilter(
            'supplier_id',
            filters.supplier_id.filter(item => item !== id)
        );
    };

    const handleShowDateInput = () => {
        inputRef.current?.showPicker();
    }
    const handleSetDate = (date:string) => {
        setFilter('created_from', date)
    } 

    console.log(documents.data)

    const hasFilter =  Boolean(filters.sort) ||
        filters.type.length > 0 ||
        filters.status.length > 0 ||
        filters.supplier_id.length > 0 ||
        Boolean(filters.created_from);

    console.log(hasFilter)
    return(
        <div className={cls.pageContent}>
            <Title as='h1' size='xl'>Документы</Title>
            <div className={cls.documentsListWrapper}>
                <FiltersList>
                    <div className={cls.filtersLeft}>
                        <FilterButton onClick={()=>handleSetSortFilter(filters.sort?? '')}>
                            <FilterNewIcon />
                            <span>
                                {!filters.sort && 'Сначала новые' }
                                {filters.sort == 'newest' && 'Сначала новые' }
                                {filters.sort == 'oldest' && 'Сначала старые'}
                            </span>
                        </FilterButton>
                        <FilterButton onClick={handleShowDocumentTypes}>
                            <span>Тип документа</span>
                            <ChevronDropDownIcon />
                            {showDocumentTypes && 
                            <ul className={cls.dropDown} ref={documentTypesListRef}>
                                {dictionaries.data.document_types.map((item)=>
                                    <li key={item.value} onClick={(e)=>handleSetDocumentType(e, item.value)}>
                                        {item.label}
                                    </li>
                                )}
                            </ul>
                            }
                        </FilterButton>
                        <FilterButton onClick={handleShowSuppliers}>
                            <span>Поставщик</span>
                            <ChevronDropDownIcon />
                            {showSuppliers && 
                            <ul className={cls.dropDown} ref={suppliersListRef}>
                                {suppliers.data.data.map((supplier)=>(
                                    <li key={supplier.id} onClick={(e)=>handleSetSupplierID(e, supplier.id)}>{supplier.name}</li>
                                ))}
                            </ul>}
                        </FilterButton>
                        <FilterButton onClick={handleShowDateInput}>
                            <span>{filters.created_from? formatUniversalDate(filters.created_from):  'Создано'}</span>
                            <CalendarIcon />
                            <input ref={inputRef}  className={cls.inputDate} type='date' value={filters.created_from?? ''} onChange={(e)=>handleSetDate(e.target.value)}/>
                        </FilterButton>
                    </div>
                    <div className={cls.filtersRight}>
                        <div className={cls.searchMethod}>
                            <span>По № оплаты</span>
                            <ChevronDropDownIcon />
                        </div>
                        <input placeholder='Поиск' value={filters.q ?? ''} onChange={(e)=>setFilter('q', e.target.value)}/>
                        <SearchIcon />
                    </div>
                </FiltersList>
                {hasFilter==true && 
                <FilterTags>
                    {filters.sort && 
                    <button onClick={()=>setFilter('sort',  '')}>
                        <div>
                            <span>Статус</span>
                            <span>{filters.sort == 'newest'? 'Сначала новые': 'Сначала старые'}</span>
                        </div>
                        <CloseCircleIcon />
                    </button>
                    }
                    {filters.type.length!==0 && 
                    filters.type.map((doc)=>(
                    <button key={doc} onClick={()=>handleRemoveDocumentType(doc)}>
                        <div>
                            <span>Тип документа:</span>
                            <span>{dictionaries.data.document_types.find(item=>item.value == doc)?.label}</span>
                        </div>
                        <CloseCircleIcon />
                    </button>
                    ))
                    }
                    {filters.supplier_id.length!==0 && 
                    filters.supplier_id.map((id)=>(
                    <button key={id} onClick={()=>handleRemoveSupplierId(id)}>
                        <div>
                            <span>Поставщик:</span>
                            <span>{suppliers.data.data.find(item=>item.id == id)?.name}</span>
                        </div>
                        <CloseCircleIcon />
                    </button>
                    ))
                    }
                    {filters.created_from && 
                    <button onClick={()=>setFilter('created_from',  '')}>
                        <div>
                            <span>Создано</span>
                            <span>{formatUniversalDate(filters.created_from)}</span>
                        </div>
                        <CloseCircleIcon />
                    </button>
                    }
                    <button onClick={resetFilters}>Очистить</button>
                </FilterTags>
                }
                <DocumentsList docs={documents.data.data}/>
                <Pagination 
                    currentPage={filters.page ?? 1}
                    lastPage={documents.data.last_page ?? 1}
                    perPage={filters.per_page ?? 10}
                    onPageChange={handlePageChange}
                    onPerPageChange={handlePerPageChange}
                />
            </div>
        </div>
    )
}