'use client'
import Title from '@/components/shared/ui/Title'
import cls from './ObjectsPageContent.module.css'
import Button from '@/components/shared/ui/Button'
import { CalendarIcon, ChevronDropDownIcon, FilterNewIcon, PlusIcon, SearchIcon } from '@/components/shared/ui/icons'
import FiltersList from '@/app/(dashboard)/suppliers/_components/SupplierItem/_components/FiltersList'
import FilterButton from '@/components/shared/ui/FilterButton'
import { useObjects } from '@/components/modules/hooks/useObjects'
import ObjectsList from '../ObjectsList'
import { useState } from 'react'
import Pagination from '@/components/shared/ui/Pagination'
import ObjectItemModal from '../ObjectItemModal'

export default function ObjectsPageContent(){

    const[page,setPage] = useState(1);
    const [showModal, setShowModal] = useState(false)
    const[perPage, setPerPage] = useState(10);

    const {objects} = useObjects();

    if (objects.isLoading) return <span>Загрузка...</span>
    if (objects.isError) return <span>Ошибка</span>
    if (!objects.data) return 

    console.log(objects.data)

    const handlePerPageChange = (value: number) => {
        setPerPage(value);
        setPage(1);
    };

    const handleShowModal = ()=>{
        setShowModal(true)
    }
    const handleCloseModal = ()=>{
        setShowModal(false)
    }

    console.log('modal', showModal)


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
                        <FilterButton>
                            <FilterNewIcon />
                            <span>Сначала новые</span>
                        </FilterButton>
                        <FilterButton>                            
                            <span>Тип</span>
                            <ChevronDropDownIcon/>
                        </FilterButton>
                        <FilterButton>                            
                            <span>Статус</span>
                            <ChevronDropDownIcon/>
                        </FilterButton>
                        <FilterButton>                            
                            <span>Создан</span>
                            <CalendarIcon/>
                        </FilterButton>
                    </div>
                    <div className={cls.searchBlock}>
                        <div>
                            <span>По названию</span>
                            <ChevronDropDownIcon />
                        </div>
                        <input placeholder='Найти'/>
                        <SearchIcon />
                    </div>
                </FiltersList>
                <ObjectsList objects={objects.data.data}/>
            </div>
            <Pagination 
                currentPage={page}
                lastPage={objects.data.last_page ?? 1}
                perPage={perPage}
                onPageChange={setPage}
                onPerPageChange={handlePerPageChange}
            />
        </div>
        {showModal==true && <ObjectItemModal onClose={handleCloseModal}/>}
        </>
    )
}