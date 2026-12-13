'use client'
import Title from '@/components/shared/ui/Title'
import cls from './DocumentsPageContent.module.css'
import { useDocuments } from '@/components/modules/hooks/useDocuments'
import { error } from 'console';
import DocumentsList from '../DocumentsList/DocumentsList';
import Pagination from '@/components/shared/ui/Pagination';
import { useState } from 'react';
import FiltersList from '@/app/(dashboard)/suppliers/_components/SupplierItem/_components/FiltersList';
import FilterButton from '@/components/shared/ui/FilterButton';
import { CalendarIcon, ChevronDropDownIcon, FilterNewIcon, SearchIcon } from '@/components/shared/ui/icons';

export default function DocumentsPageContent(){

    const [page, setPage] = useState(1)
    const [perPage, setPerPage] = useState(10)

    const {documents} = useDocuments({
        per_page: perPage,
        page: page
    });

    if (documents.isError) return <span>Ошибка</span>
    if (documents.isLoading) return <span>Загрузка</span>
    if (!documents.data) return

    const handlePerPageChange = (value: number) => {
        setPerPage(value);
        setPage(1);
    };

    console.log(documents.data)

    return(
        <div className={cls.pageContent}>
            <Title as='h1' size='xl'>Документы</Title>
            <div className={cls.documentsListWrapper}>
                <FiltersList>
                    <div className={cls.filtersLeft}>
                        <FilterButton>
                            <FilterNewIcon />
                            <span>Сначала новые</span>
                        </FilterButton>
                        <FilterButton>
                            <span>Тип документа</span>
                            <ChevronDropDownIcon />
                        </FilterButton>
                        <FilterButton>
                            <span>Поставщик</span>
                            <ChevronDropDownIcon />
                        </FilterButton>
                        <FilterButton>
                            <span>Создано</span>
                            <CalendarIcon />
                        </FilterButton>
                    </div>
                    <div className={cls.filtersRight}>
                        <div className={cls.searchMethod}>
                            <span>По № оплаты</span>
                            <ChevronDropDownIcon />
                        </div>
                        <input placeholder='Поиск'/>
                        <SearchIcon />
                    </div>
                </FiltersList>
                <DocumentsList docs={documents.data.data}/>
                <Pagination 
                    currentPage={page}
                    lastPage={documents.data.last_page ?? 1}
                    perPage={perPage}
                    onPageChange={setPage}
                    onPerPageChange={handlePerPageChange}
                />
            </div>
        </div>
    )
}