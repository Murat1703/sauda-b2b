'use client'
import Title from '@/components/shared/ui/Title'
import cls from './PaymentsPageContent.module.css'
import FiltersList from '@/app/(dashboard)/suppliers/_components/SupplierItem/_components/FiltersList'
import FilterButton from '@/components/shared/ui/FilterButton'
import { CalendarIcon, ChevronDropDownIcon, ChevronRightIcon, FilterNewIcon } from '@/components/shared/ui/icons'
import Link from 'next/link'
import { usePayments } from '@/components/modules/hooks/usePayments'
import { formatNumber } from '@/components/shared/lib/counts/formatNumber'
import PaymentsPageList from '../PaymentsPageList'
import Pagination from '@/components/shared/ui/Pagination'
import { useState } from 'react'

export default function PaymentsPageContent(){

    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(10);
    const [statusArr, setStatusArr] = useState<string[]>([]);

    const {payments} = usePayments({
        per_page: perPage,
        page: page,
        status: statusArr,
    });

    if (payments.isError) return <span>{payments.error.message}</span>
    if (payments.isLoading) return <span>Загрузка...</span>
    if (!payments.data) return

    console.log(payments.data)

    const handlePerPageChange = (value: number) => {
        setPerPage(value);
        setPage(1);
    };

    return(
        <div className={cls.paymentsPage}>
            <Title as='h1' size='xl'>Оплаты и счета</Title>
            <div className={cls.pageInner}>
                <div className={cls.paymentsCounts}>
                    <Title as='h3' size='md'>
                        Задолженность
                    </Title>
                    <div className={cls.countsList}>
                        <Link href={`/payments/`} onClick={()=>setStatusArr([])}>
                            <div>
                                <div>
                                    <span>Текущая</span>
                                    <span>Общая сумма на текущий день</span>
                                </div>
                                <span>{formatNumber(payments.data.summary.current)} ₸</span>
                            </div>
                            <button>
                                <ChevronRightIcon />
                            </button>
                        </Link>
                        <Link href={`/payments/`} onClick={()=>setStatusArr(prev=>[...prev, 'planned', 'partially_paid'])}>
                            <div>
                                <div>
                                    <span>Выставленная</span>
                                    <span>Cумма по выставленным документам</span>
                                </div>
                                <span>{formatNumber(payments.data.summary.issued)} ₸</span>
                            </div>
                            <button>
                                <ChevronRightIcon />
                            </button>
                        </Link>
                        <Link href={`/payments/`}>
                            <div>
                                <div>
                                    <span>Просроченная</span>
                                    <span>С истекшим сроком оплаты</span>
                                </div>
                                <span className={cls.overduePayment}>{formatNumber(payments.data.summary.overdue)} ₸</span>

                            </div>
                            <button>
                                <ChevronRightIcon />
                            </button>
                        </Link>
                    </div>
                </div>
                <div>
                    <FiltersList>
                        <div className={cls.left}>
                            <FilterButton>
                                <FilterNewIcon/>
                                <span>Сначала новые</span>
                            </FilterButton>
                            <FilterButton>
                                <span>Статусы</span>
                                <ChevronDropDownIcon />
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
                <div className={cls.list}>
                    <PaymentsPageList payments={payments.data?.data}/>
                </div>
                <Pagination 
                    currentPage={page}
                    lastPage={payments.data.last_page ?? 1}
                    perPage={perPage}
                    onPageChange={setPage}
                    onPerPageChange={handlePerPageChange}
                />
            </div>
        </div>
    )
}