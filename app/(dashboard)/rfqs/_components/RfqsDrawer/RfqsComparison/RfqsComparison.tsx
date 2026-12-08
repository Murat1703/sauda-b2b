import { useRfqsItemComparison } from '@/components/modules/hooks/useRfqs';
import cls from './RfqsComparison.module.css'
import Title from '@/components/shared/ui/Title';
import { CancelIcon, CheckIcon, ClockIcon, CloseIcon, ConfirmIcon, DeliveriesIcon, EditIcon, PaymentIcon, StarIcon, SumIcon } from '@/components/shared/ui/icons';
import { Fragment } from 'react/jsx-runtime';
import { supplierColumnsHeader } from './table.config';
import NotAvalableIcon from '@/components/shared/ui/icons/NotAvalableIcon';
import { formatNumber } from '@/components/shared/lib/counts/formatNumber';
import { formatUniversalDate } from '@/components/shared/lib/date/formatUniversalDate';

type Props = {
    id: number,
    onClose: ()=>void;
}

export default function RfqsComparison ({id, onClose}:Props) {
    const {rfqsItemComparison } = useRfqsItemComparison(id)

    if (!rfqsItemComparison.data) return 

    if (rfqsItemComparison.isLoading) return <span>Загрузка сравнительного анализа</span>

    console.log('Дата =- ',rfqsItemComparison.data)

    const columns = rfqsItemComparison.data.columns.map(column => ({
        ...column,
        headers: supplierColumnsHeader.filter(header => {
            if (header.key === 'analog_name') {
                return column.cells.some(cell => !!cell.analog_name);
            }
            return true;
        })
    }));

    console.log('COLUMNS; ; ' ,columns)


    return(
        <div className={cls.comparisonModalWrapper} onClick={onClose}>
            <div className={cls.comparisonContent} onClick={(e)=>e.stopPropagation()}>
                <div className={cls.header}>
                    <Title as='h3' size='lg'>
                        Сравнительный анализ откликов {rfqsItemComparison.data.rfq.number}
                    </Title>
                    <button onClick={onClose}>
                        <CloseIcon />
                    </button>
                </div>
                <div className={cls.tableWrapper}>
                    <table className={cls.table}>
                        <thead>
                            <tr>
                                <th colSpan={4}></th>
                                {columns.map((column, index) => (
                                    <th 

                                        key={index}
                                        colSpan={column.headers.length}
                                    >
                                        <div className={cls.responseSupplierTh}>
                                            <span>
                                                {column.response.supplier.name}
                                            </span>
                                            <div className={cls.rating}>
                                                <StarIcon />
                                                <span>Рейтинг</span>
                                                <span>{column.response.supplier.rating ?? 'Не указан'}</span>
                                            </div>

                                        </div>
                                    </th>
                                ))}
                            </tr>
                            <tr>
                                <th>№</th>
                                <th>Наименование</th>
                                <th>Кол-во</th>
                                <th>Ед.</th>
                                {columns.map((column, index) => (
                                    <Fragment key={index}>
                                        {column.headers.map(header => (
                                            <th key={header.key}>
                                                {header.label}
                                            </th>
                                        ))}
                                    </Fragment>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {rfqsItemComparison.data.items.map((item, index) => (
                                <tr key={item.id}>
                                    <td>{index + 1}</td>
                                    <td>
                                        <div className={cls.productName}>
                                            <span>{item.name}</span>
                                            <span>{item.model}</span>
                                        </div>
                                    </td>
                                    <td>{item.quantity}</td>
                                    <td>{item.unit.name}</td>

                                    {columns.map((column, index) => {
                                        const cell = column.cells.find(
                                            cell => cell.rfq_item_id === item.id
                                        );

                                        return (
                                            <Fragment key={index}>
                                                {column.headers.map(header => (
                                                    <td key={header.key} className={(cell?.is_best_price == true && header.key=='sum')? cls.bestPrice: ''}>
                                                        {header.key == 'availability' ? (
                                                            cell?.availability === 'original'
                                                                ? <ConfirmIcon />
                                                                : cell?.analog_name
                                                                    ? <span className={cls.analogText}>Аналог</span>
                                                                    : <NotAvalableIcon />
                                                        ) : (
                                                            cell?.[header.key] ? <span className={(cell?.is_short == true && header.key=='quantity')? cls.shortQuantity: ''}>{cell?.[header.key]}</span>: <span></span>
                                                        )}
                                                    </td>
                                                ))}
                                            </Fragment>
                                        );
                                    })}
                                </tr>
                            ))}
                        </tbody>
                        <tfoot>
                            <tr>
                                <td><SumIcon /></td>
                                <td colSpan={3}>Итого</td>
                                {columns.map((column, index)=>(
                                    <td colSpan={column.headers.length} key={index} >
                                        {column.response.items_total}
                                    </td>
                                ))}
                            </tr>
                            <tr>
                                <td><DeliveriesIcon /></td>
                                <td colSpan={3}>Итого с доставкой</td>
                                {columns.map((column, index)=>(
                                    <td colSpan={column.headers.length} key={index} >
                                        <span className={column.is_best_total ? cls.bestPrice: ''}>
                                            {column.response.total}
                                        </span>
                                    </td>
                                ))}
                            </tr>
                            <tr>
                                <td><ClockIcon /></td>
                                <td colSpan={3}>Срок поставки</td>
                                {columns.map((column, index)=>(
                                    <td colSpan={column.headers.length} key={index} >
                                        <div className={cls.deliveryInfo}>
                                            <span>
                                                {column.delivery_groups.map((item,index)=>(
                                                <Fragment key={index}>{item.positions}</Fragment>
                                                ))}
                                            </span>
                                            <span>{column.delivery_groups.map((item,index)=>(
                                                <Fragment key={index}>{formatUniversalDate(item.delivery_date)}</Fragment>
                                            ))}</span>
                                        </div>
                                    </td>
                                ))}
                            </tr>
                            <tr>
                                <td><PaymentIcon /></td>
                                <td colSpan={3}>Условия оплаты</td>
                                {columns.map((column, index)=>(
                                    <td colSpan={column.headers.length} key={index} >
                                        <div className={cls.paymentInfo}>
                                            <span>{column.payment_term ? column?.payment_term?.name: 'Не указано'}</span>
                                        </div>
                                    </td>
                                ))}
                            </tr>
                            <tr>
                                <td colSpan={4}></td>
                                {columns.map((column, index)=>(
                                    <td colSpan={column.headers.length} key={index} >
                                        <div className={cls.buttons}>
                                            <button>
                                                <CancelIcon />
                                                <span>Отклонить</span>
                                            </button>
                                            <button>
                                                <EditIcon />
                                                <span>На доработку</span>
                                            </button>
                                            <button>
                                                <CheckIcon />
                                                <span>Выбрать</span>
                                            </button>
                                        </div>
                                    </td>
                                ))}
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>
        </div>
    )
}