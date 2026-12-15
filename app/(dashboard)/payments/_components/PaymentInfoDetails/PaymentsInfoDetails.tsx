
'use client'
import { usePaymentItem } from '@/components/modules/hooks/usePayments'
import cls from './PaymentsInfoDetails.module.css'
import Title from '@/components/shared/ui/Title'
import { CancelIcon, CheckIcon, CloseIcon, CommentIcon, DownloadIcon, FavoriteIcon, HistoryIcon, MoreIcon, ShowMoreIcon, StarIcon, ViewIcon } from '@/components/shared/ui/icons'
import Image from 'next/image'
import StatusBadge from '@/components/shared/ui/StatusBadge'
import { formatNumber } from '@/components/shared/lib/counts/formatNumber'
import { formatUniversalDate } from '@/components/shared/lib/date/formatUniversalDate'
import Link from 'next/link'
import { useState } from 'react'
import PaymentModalAccept from '../PaymentModalAccept'

type Props = {
    id: number | null,
    onClose: ()=> void
}

export default function PaymentsInfoDetails({id, onClose}:Props){   
    const {paymentItem} = usePaymentItem(id)

    const [isAccept, setIsAccept] = useState(false)

    if (!id) return null
    if (paymentItem.isLoading) return <span>Загрузка...</span>
    if (paymentItem.isError) return <span>{paymentItem.error.message}</span>
    if (!paymentItem.data) return

    const payment = paymentItem.data.payment;
    
    const handleShowAcceptModal = () =>{
        setIsAccept(true)
    }
    const handleCloseAcceptModal = () =>{
        setIsAccept(false)
    }
    console.log(paymentItem.data)



    
    return(
        <>
        <div className={cls.paymentInfoWrapper} onClick={onClose}>
            <div className={cls.paymentContent} onClick={(e)=>e.stopPropagation()}>
                <div className={cls.title}>
                    <Title as='h3' size='md'>
                        Оплата {paymentItem.data.payment.number}
                    </Title>
                    <button onClick={onClose}>
                        <CloseIcon />
                    </button>
                </div>
                <div className={cls.content}>
                    <div className={cls.contentInfo}>
                        <Title as='h4' size='md'>
                            Данные по оплате
                        </Title>
                        <div className={cls.infoContentItem}>
                            <span>Поставщик</span>
                            <div className={cls.supplierInfo}>
                                <div className={cls.supplierInfoItem}>
                                    <div className={cls.logo}>
                                        {paymentItem.data.payment.counterparty.logo_url ? <Image
                                        width={32} height={32} src={paymentItem.data.payment.counterparty.logo_url} alt={paymentItem.data.payment.counterparty.number}
                                        />: ''}
                                    </div>
                                    <div className={cls.supplierTitleBlock}>
                                        <span>{paymentItem.data.payment.counterparty.name}</span>
                                        <div>
                                            <StarIcon />
                                            <span>Рейтинг</span>
                                            <span>{paymentItem.data.payment.counterparty.rating}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className={cls.supplierActions}>
                                    <button>
                                        <FavoriteIcon />
                                    </button>
                                    <button>
                                        <ShowMoreIcon />
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className={cls.infoContentColumns}>
                            <div className={cls.infoDetailsList}>
                                <span>Данные поставки</span>
                                <ul>
                                    <li>
                                        <span>ID оплаты</span>
                                        <span>{payment.number}</span>
                                    </li>
                                    <li>
                                        <span>Дата создания</span>
                                        <span>{payment.created_at}</span>
                                    </li>
                                    <li>
                                        <span>ID сделки</span>
                                        <span>{payment.deal.number}</span>
                                    </li>
                                    <li>
                                        <span>ID сделки</span>
                                        <span>{payment.rfq.number}</span>
                                    </li>
                                    <li>
                                        <span>Город, регион</span>
                                        <span>{payment.counterparty.city}</span>
                                    </li>
                                    <li>
                                        <span>Объект</span>
                                        <span>{payment.object.display_name}</span>
                                    </li>
                                    <li>
                                        <span>Ответственный</span>
                                        <span>{payment.responsible.short_name}({payment.responsible.role_label})</span>
                                    </li>
                                </ul>
                            </div>
                            <div className={cls.infoDetailsList}>
                                <span>Текущий статус</span>
                                <ul>
                                    <li>
                                        <span>Статус</span>
                                        <StatusBadge status={payment.status}/>
                                    </li>
                                    {payment.status.value == 'planned' &&
                                    <li>
                                        <span>К оплате</span>
                                        <span>{formatNumber(payment.amount)} ₸</span>
                                    </li>
                                    }
                                    {payment.status.value == 'invoice_rejected' && 
                                    <>
                                    <li>
                                        <span>Выставлено, дата</span>
                                        <span>{formatUniversalDate(payment.invoice_issued_at)}</span>
                                    </li>
                                    <li>
                                        <span>Ожидаемая дата платежа</span>
                                        <span>{formatUniversalDate(payment.due_date)}</span>
                                    </li>
                                    <li>
                                        <span>К оплате, сумма</span>
                                        <span>{formatNumber(payment.amount)} ₸</span>
                                    </li>
                                    <li>
                                        <span>Оплачено, сумма</span>
                                        <span>{formatNumber(payment.paid_amount)} ₸</span>
                                    </li>
                                    </>
                                    }
                                    {payment.status.value == 'sent_to_payment' && 
                                    <>
                                    <li>
                                        <span>Выставлено, дата</span>
                                        <span>{formatUniversalDate(payment.invoice_issued_at)}</span>
                                    </li>
                                    <li>
                                        <span>Ожид. дата платежа</span>
                                        <span>{formatUniversalDate(payment.due_date)}</span>
                                    </li>
                                    <li>
                                        <span>К оплате</span>
                                        <span>{formatNumber(payment.amount)} ₸</span>
                                    </li>
                                    <li>
                                        <span>Оплачено, сумма</span>
                                        <span>{formatNumber(payment.paid_amount)} ₸</span>
                                    </li>
                                    </>
                                    }
                                    {(payment.status.value == 'on_confirmation' || payment.status.value == 'partially_paid' || payment.status.value == 'paid') && 
                                    <>
                                    <li>
                                        <span>Выставлено, дата</span>
                                        <span>{formatUniversalDate(payment.invoice_issued_at)}</span>
                                    </li>
                                    <li>
                                        <span>Ожид. платежа, дата</span>
                                        <span>{formatUniversalDate(payment.due_date)}</span>
                                    </li>
                                    <li>
                                        <span>Оплачено, дата</span>
                                        <span>{payment.paid_at? formatUniversalDate(payment.paid_at): 'Не оплачено'}</span>
                                    </li>
                                    <li>
                                        <span>К оплате</span>
                                        <span>{formatNumber(payment.amount)} ₸</span>
                                    </li>
                                    <li>
                                        <span>Оплачено</span>
                                        <span>{formatNumber(payment.paid_amount)} ₸</span>
                                    </li>
                                    </>
                                    }
                                    {payment.status.value=='invoiced' && 
                                    <>
                                    <li>
                                        <span>Выставлено, дата</span>
                                        <span>{formatUniversalDate(payment.invoice_issued_at)}</span>
                                    </li>
                                    <li>
                                        <span>Ожид. платежа, дата</span>
                                        <span>{formatUniversalDate(payment.due_date)}</span>
                                    </li>
                                    <li>
                                        <span>К оплате, сумма</span>
                                        <span>{formatNumber(payment.amount)} ₸</span>
                                    </li>
                                    </>
                                    }
                                </ul>
                            </div>
                        </div>
                    </div>
                    {payment.status.value=='invoice_rejected' && 
                    <div className={cls.documents}>
                        <div>
                            <Title as='h3' size='md'>Документы</Title>
                        </div>
                        <div>
                            {payment.invoice.files.map((file)=>(
                            <div className={cls.rejectLinkBlock} key={file.id}>
                                <div>
                                    <span>{file.name}</span>
                                </div>
                                <div>
                                    <StatusBadge status={payment.status}/>
                                </div>
                                <div className={cls.actionButtons}>
                                    <Link href={file.url} target='_blank'>
                                        <ViewIcon />
                                    </Link>
                                    <Link href={file.url} target='_blank'>
                                        <DownloadIcon />
                                    </Link>
                                </div>
                            </div>
                            ))}

                            <div className={cls.reasonBlock}>
                                <span>Причина отклонения:</span>
                                <span>{payment.invoice_reject_reason?.text}</span>
                            </div>
                        </div>

                    </div>
                    }
                    {(payment.status.value == 'sent_to_payment'|| payment.status.value== 'on_confirmation' || payment.status.value == 'partially_paid' || payment.status.value == 'paid'  || payment.status.value == 'invoiced') &&
                    <div className={cls.documents}>
                        <div>
                            <Title as='h3' size='md'>Документы</Title>
                        </div>
                        <div>
                            {payment.invoice.files.map((file)=>(
                            <div className={cls.rejectLinkBlock} key={file.id}>
                                <div>
                                    <span>{file.name}</span>
                                </div>
                                <div>
                                    <span>{payment.invoice.status_label}</span>
                                </div>
                                <div className={cls.actionButtons}>
                                    <Link href={file.url} target='_blank'>
                                        <ViewIcon />
                                    </Link>
                                    <Link href={file.url} target='_blank'>
                                        <DownloadIcon />
                                    </Link>
                                </div>
                            </div>
                            ))}

                        </div>

                    </div> 
                    }
                </div>
                <div className={cls.footer}>
                    {(payment.status.value == 'planned' || payment.status.value == 'invoice_rejected' || payment.status.value == 'on_confirmation' || payment.status.value == 'paid') && 
                    <div className={`${cls.footerBtns} ${cls.planned}`}>
                        <button>
                            <CommentIcon />
                            <span>Комментировать</span>
                        </button>
                        <button>
                            <HistoryIcon />
                            <span>Журнал событий</span>
                        </button>
                        <button>
                            <MoreIcon />
                        </button>
                    </div>
                    }
                    {payment.status.value == 'sent_to_payment' && 
                    <div className={`${cls.footerBtns} ${cls.sentToPayment}`}>
                        <button>
                            <CheckIcon/>
                            <span>Счет оплачен</span>
                        </button>
                        <button>
                            <CommentIcon />
                            <span>Комментировать</span>
                        </button>
                        <button>
                            <HistoryIcon />
                            <span>Журнал событий</span>
                        </button>
                        <button>
                            <MoreIcon />
                        </button>
                    </div>
                    }
                    {payment.status.value == 'partially_paid' && 
                    <div className={`${cls.footerBtns} ${cls.sentToPayment}`}>
                        <button>
                            <CheckIcon/>
                            <span>Добавить оплату</span>
                        </button>
                        <button>
                            <CommentIcon />
                            <span>Комментировать</span>
                        </button>
                        <button>
                            <HistoryIcon />
                            <span>Журнал событий</span>
                        </button>
                        <button>
                            <MoreIcon />
                        </button>
                    </div>
                    }
                    {payment.status.value == 'invoiced' && 
                    <div className={`${cls.footerBtns} ${cls.invoicedBtns}`}>
                        <button>
                            <CancelIcon/>
                            <span>Отклонить счет</span>
                        </button>
                        <button onClick={handleShowAcceptModal}>
                            <CheckIcon />
                            <span>Подтвердить счет и отправить на оплату</span>
                        </button>
                        <button>
                            <MoreIcon />
                        </button>
                    </div>
                    }
                </div>
            </div>
        </div>
        {isAccept && <PaymentModalAccept onClose={handleCloseAcceptModal} payment={payment}/>}
        </>
    )
}