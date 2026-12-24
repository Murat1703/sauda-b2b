import DashboardMetrics from "@/components/widgets/DashboardMetrics";
import cls from './DashBoardSupplierDeliveries.module.css'
import Title from "@/components/shared/ui/Title";
import { formatShortDate } from "@/components/shared/lib/date/formatShortDate";
import Link from "next/link";
import { ChevronRightIcon } from "@/components/shared/ui/icons";
import { SupplierDeliveriesCount } from "@/components/modules/types/dashboard.supplier.types";

type Props = {
    deliveries: SupplierDeliveriesCount
}
export default function DashBoardSupplierDeliveries({deliveries}:Props){

    const todayDate = new Date();

    return(
        <DashboardMetrics>
            <Title as="h3" size="md" className={cls.title}>
                Поставки на сегодня, {formatShortDate (todayDate)}
            </Title>
            <div className={cls.countersList}>
                <Link href={'/dashboard'}>
                    <div className={cls.metricsCounts}>
                        <span>{deliveries.summary.on_acceptance}</span>
                        <span>На потверждении</span>
                    </div>
                    <ChevronRightIcon />
                </Link>
                <Link href={'/dashboard'}>
                    <div className={cls.metricsCounts}>
                        <span>{deliveries.summary.planned}</span>
                        <span>На потверждении</span>
                    </div>
                    <ChevronRightIcon />
                </Link>
                <Link href={'/dashboard'}>
                    <div className={cls.metricsCounts}>
                        <span>{deliveries.summary.accepted}</span>
                        <span>Принято</span>
                    </div>
                    <ChevronRightIcon />
                </Link>
                <Link href={'/dashboard'}>
                    <div className={cls.metricsCounts}>
                        <span>{deliveries.summary.discrepancies}</span>
                        <span>Расхождения</span>
                    </div>
                    <ChevronRightIcon />
                </Link>
            </div>
            <div className={cls.tableContent}>
                {deliveries.items.length > 0 ?  
                <table className={cls.table}>
                    <thead>
                        <tr>
                            <th>Время</th>
                            <th>Закупщик</th>
                            <th>Объект</th>
                            <th>Статус</th>
                            <th></th>
                            <th></th>
                        </tr>
                    </thead>
                </table> 
                :<span>Не найдены элементы</span>}
            </div>
        </DashboardMetrics>
    )
}