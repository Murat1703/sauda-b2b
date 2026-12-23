'use client'
import Title from '@/components/shared/ui/Title'
import cls from './PaymentsPageContent.module.css'
import FiltersList from '@/app/(dashboard)/suppliers/_components/SupplierItem/_components/FiltersList'
import FilterButton from '@/components/shared/ui/FilterButton'
import { CalendarIcon, ChevronDropDownIcon, ChevronRightIcon, CloseCircleIcon, FilterNewIcon } from '@/components/shared/ui/icons'
import { usePaymensSummary, usePayments } from '@/components/modules/hooks/usePayments'
import { formatNumber } from '@/components/shared/lib/counts/formatNumber'
import PaymentsPageList from '../PaymentsPageList'
import Pagination from '@/components/shared/ui/Pagination'
import { useRef, useState } from 'react'
import { usePaymentFilters } from '@/components/modules/hooks/usePaymentFilters'
import { paymentStatuses } from '@/components/shared/lib/variables'
import { useClickOutside } from '@/components/modules/hooks/useClickOutside'
import FilterTags from '@/app/(dashboard)/suppliers/_components/FilterTags'
import { stat } from 'fs'


export default function PaymentsPageContent(){

    const {paymentsSummary} = usePaymensSummary(); 
    const statusesListRef = useRef<HTMLUListElement>(null)


    const {filters, setFilter, resetFilters} = usePaymentFilters()
    const [showStatus, setShowStatus] = useState(false)
    useClickOutside(statusesListRef, ()=>setShowStatus(false))

    const {payments} = usePayments({
        per_page: filters.per_page,
        page: filters.page,
        status: filters.status,
        sort: filters.sort 
    });
    console.log('payment filters', filters)

    if (paymentsSummary.isError) return <span>{paymentsSummary.error.message}</span>
    if (paymentsSummary.isLoading) return <span>Загрузка...</span>
    if (!paymentsSummary.data) return

    if (payments.isError) return <span>{payments.error.message}</span>
    if (payments.isLoading) return <span>Загрузка...</span>
    if (!payments.data) return

    const handlePerPageChange = (value: number) => {
        setFilter('per_page', value)
    };

    const sort = filters.sort || 'newest';

    const handleSort = () => {
        setFilter(
            'sort',
            sort === 'newest' ? 'oldest' : 'newest'
        );
    };

    const handleShowStatusesList = () =>{
        setShowStatus(true)
    }

    const handleSetStatus = (status: string) => {
        const statuses = filters.status ?? [];

        const nextStatuses = statuses.includes(status)
            ? statuses.filter(item => item !== status)
            : [...statuses, status];

        setFilter('status', nextStatuses);
    };

    const handleResetSort = () => {
        setFilter('sort', '')        
    }

    const handleRemoveStatus = (value:string) => {
        setFilter(
            'status',
            (filters.status?? []).filter(item => item !== value)
        );
    };


const hasFilters =
    Boolean(filters.sort) ||
    (filters.status?.length ?? 0) > 0 ||
    Boolean(filters.issued_from) ||
    Boolean(filters.issued_to) ||
    Boolean(filters.paid_at) ||
    Boolean(filters.q);


    console.log(payments.data)

    return(
        <div className={cls.paymentsPage}>
            <Title as='h1' size='xl'>Оплаты и счета</Title>
            <div className={cls.pageInner}>
                <div className={cls.paymentsCounts}>
                    <Title as='h3' size='md'>
                        Задолженность
                    </Title>
                    <div className={cls.countsList}>
                        <button onClick={()=>setStatusArr([])}>
                            <div>
                                <div>
                                    <span>Текущая</span>
                                    <span>Общая сумма на текущий день</span>
                                </div>
                                <span>{formatNumber(paymentsSummary.data.summary.current)} ₸</span>
                            </div>
                        </button>
                        <button 
                            onClick={()=>setStatusArr(prev=>[...prev, 'planned', 'partially_paid'])}
                        >
                            <div>
                                <div>
                                    <span>Выставленная</span>
                                    <span>Cумма по выставленным документам</span>
                                </div>
                                <span>{formatNumber(paymentsSummary.data.summary.issued)} ₸</span>
                            </div>
                            <div>
                                <ChevronRightIcon />
                            </div>
                        </button>
                        <button>
                            <div onClick={()=>setStatusArr(prev=>[...prev, 'invoice_rejected'])}>
                                <div>
                                    <span>Просроченная</span>
                                    <span>С истекшим сроком оплаты</span>
                                </div>
                                <span className={cls.overduePayment}>{formatNumber(paymentsSummary.data.summary.overdue)} ₸</span>

                            </div>
                            <div>
                                <ChevronRightIcon />
                            </div>
                        </button>
                    </div>
                </div>
                <div>
                    <FiltersList>
                        <div className={cls.left}>
                            <FilterButton onClick={()=>handleSort(sort)}>
                                <FilterNewIcon/>
                                <span>{filters.sort == 'newest'? 'Сначала новые':'Сначала старые'}</span>
                            </FilterButton>
                            <FilterButton onClick={handleShowStatusesList}>
                                <span>Статусы</span>
                                <ChevronDropDownIcon />
                                {showStatus && 
                                <ul className={cls.dropdown} ref={statusesListRef}>
                                    {paymentStatuses.map((status,index)=>(
                                        <li key={index} onClick={()=>handleSetStatus(status.value)}>
                                            {status.label}
                                        </li>
                                    ))}
                                </ul>
                                }
                            </FilterButton>
                            <FilterButton>
                                <span>Выставлено</span>
                                <CalendarIcon />
                            </FilterButton>
                            <FilterButton>
                                <span>Оплачено</span>
                                <CalendarIcon />
                            </FilterButton>
                        </div>
                        <div></div>
                    </FiltersList>
                </div>
                {hasFilters && 
                <FilterTags>
                    {filters.sort && 
                    <button onClick={handleResetSort}>
                        <div>
                            <span>Сортировка:</span>
                            <span>{filters.sort == 'newest'? 'Сначала новые':'Сначала старые'}</span>
                        </div>
                        <CloseCircleIcon />
                    </button>
                    }
                    {(filters.status?.length !== 0) && 
                        filters.status?.map((status, index)=>(
                            <button key={index} onClick={()=>handleRemoveStatus(status)}>
                                <div>
                                    <span>Статус:</span>
                                    <span>
                                        {paymentStatuses.find(item => item.value == status)?.label}
                                    </span>
                                </div>
                                <CloseCircleIcon />
                            </button>
                        ))
                    }
                    <button onClick={resetFilters}>Очистить</button>
                </FilterTags>
                }
                <div className={cls.list}>
                    <PaymentsPageList payments={payments.data?.data}/>
                </div>
                <Pagination 
                    currentPage={filters.page}
                    perPage={filters.per_page}
                    lastPage={payments.data.last_page}
                    onPageChange={(page) => setFilter('page', page)}
                    onPerPageChange={handlePerPageChange}
                />
            </div>
        </div>
    )
}