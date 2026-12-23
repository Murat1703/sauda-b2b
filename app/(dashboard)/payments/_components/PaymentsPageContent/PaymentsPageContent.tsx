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
import { formatUniversalDate } from '@/components/shared/lib/date/formatUniversalDate'


export default function PaymentsPageContent(){

    const {paymentsSummary} = usePaymensSummary(); 
    const statusesListRef = useRef<HTMLUListElement>(null)
    const issuedFromDate = useRef<HTMLInputElement>(null)
    const issuedToDate = useRef<HTMLInputElement>(null)


    const {filters, setFilter, resetFilters} = usePaymentFilters()
    const [showStatus, setShowStatus] = useState(false)
    useClickOutside(statusesListRef, ()=>setShowStatus(false))

    const {payments} = usePayments({
        per_page: filters.per_page,
        page: filters.page,
        status: filters.status,
        sort: filters.sort ,
        issued_from: filters.issued_from,
        issued_to: filters.issued_to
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

    const handleShowIssuedFromDate = () =>{
        issuedFromDate.current?.showPicker();
    }

    const handleResetIssuedFrom =() =>{
        setFilter('issued_from', '')
    }

    const handleShowIssuedToDate = () =>{
        issuedToDate.current?.showPicker();
    }

    const handleResetIssuedTo =() =>{
        setFilter('issued_to', '')
    }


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
                        <button onClick={()=>setFilter('status', [])}>
                            <div>
                                <div>
                                    <span>Текущая</span>
                                    <span>Общая сумма на текущий день</span>
                                </div>
                                <span>{formatNumber(paymentsSummary.data.summary.current)} ₸</span>
                            </div>
                        </button>
                        <button 
                            onClick={()=>setFilter('status', ['planned', 'on_confirmation'])}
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
                        <button onClick={()=>setFilter('status', ['invoice_rejected'])}>
                            <div >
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
                            <FilterButton onClick={()=>handleSort()}>
                                <FilterNewIcon/>
                                <span>{filters.sort == 'newest'? 'Сначала новые':'Сначала старые'}</span>
                            </FilterButton>
                            <FilterButton onClick={handleShowStatusesList}>
                                <span>Статусы</span>
                                <ChevronDropDownIcon />
                                {showStatus && 
                                <ul className={cls.dropdown} ref={statusesListRef}>
                                    {paymentStatuses.map((status,index)=>(
                                        <li key={index} onClick={(e)=>{e.stopPropagation(); handleSetStatus(status.value); setShowStatus(false)}}>
                                            {status.label}
                                        </li>
                                    ))}
                                </ul>
                                }
                            </FilterButton>
                            <FilterButton onClick={handleShowIssuedFromDate}>
                                <span>{filters.issued_from ?? 'Выставлено'} </span>
                                <CalendarIcon />
                                <input 
                                    type="date" 
                                    className={cls.date} 
                                    ref={issuedFromDate} 
                                    value={filters.issued_from ?? ''} onChange={(e)=>setFilter('issued_from', e.target.value)}
                                />
                            </FilterButton>
                            <FilterButton onClick={handleShowIssuedToDate}>
                                <span>{filters.issued_to ?? 'Оплачено'}</span>
                                <CalendarIcon />
                                <input 
                                    type="date" 
                                    className={cls.date} 
                                    ref={issuedToDate} 
                                    value={filters.issued_to ?? ''} onChange={(e)=>setFilter('issued_to', e.target.value)}
                                />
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
                    {filters.issued_from && 
                    <button onClick={handleResetIssuedFrom}>
                        <div>
                            <span>Дата выставления счета:</span>
                            <span>{formatUniversalDate(filters.issued_from)}</span>
                        </div>
                        <CloseCircleIcon />
                    </button>
                    }
                    {filters.issued_to && 
                    <button onClick={handleResetIssuedTo}>
                        <div>
                            <span>Дата выставления счета:</span>
                            <span>{formatUniversalDate(filters.issued_to)}</span>
                        </div>
                        <CloseCircleIcon />
                    </button>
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