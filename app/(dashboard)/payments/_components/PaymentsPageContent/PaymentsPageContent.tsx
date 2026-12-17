'use client'
import Title from '@/components/shared/ui/Title'
import cls from './PaymentsPageContent.module.css'
import FiltersList from '@/app/(dashboard)/suppliers/_components/SupplierItem/_components/FiltersList'
import FilterButton from '@/components/shared/ui/FilterButton'
import { CalendarIcon, ChevronDropDownIcon, ChevronRightIcon, FilterNewIcon } from '@/components/shared/ui/icons'
import { usePayments } from '@/components/modules/hooks/usePayments'
import { formatNumber } from '@/components/shared/lib/counts/formatNumber'
import PaymentsPageList from '../PaymentsPageList'
import Pagination from '@/components/shared/ui/Pagination'
import { useState, useEffect } from 'react'
import {
    useRouter,
    usePathname,
    useSearchParams
} from 'next/navigation';
export default function PaymentsPageContent(){

    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const [page, setPage] = useState(Number(searchParams.get('page')) || 1);
    const [perPage, setPerPage] = useState(Number(searchParams.get('per_page')) || 10);
    const [statusArr, setStatusArr] = useState<string[]>(searchParams.getAll('status'));
    
    useEffect(() => {
        const params = new URLSearchParams(searchParams.toString());

        params.set('page', String(page));
        params.set('per_page', String(perPage));

        params.delete('status');

        statusArr.forEach(status => {
            params.append('status', status);
        });
        
        const query = params.toString();

        if (query !== searchParams.toString()) {
            router.replace(`${pathname}?${query}`, {
                scroll: false
            });
        }

    }, [page, perPage, statusArr, pathname, router, searchParams]);


    const {payments} = usePayments({
        per_page: perPage,
        page: page,
        status: statusArr,
    });

    if (payments.isError) return <span>{payments.error.message}</span>
    if (payments.isLoading) return <span>Загрузка...</span>
    if (!payments.data) return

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
                        <button onClick={()=>setStatusArr([])}>
                            <div>
                                <div>
                                    <span>Текущая</span>
                                    <span>Общая сумма на текущий день</span>
                                </div>
                                <span>{formatNumber(payments.data.summary.current)} ₸</span>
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
                                <span>{formatNumber(payments.data.summary.issued)} ₸</span>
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
                                <span className={cls.overduePayment}>{formatNumber(payments.data.summary.overdue)} ₸</span>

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