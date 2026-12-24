import DashboardMetrics from "@/components/widgets/DashboardMetrics";
import cls from './DashBoardSupplierApproval.module.css'
import Link from "next/link";
import { ChevronRightWhiteIcon } from "@/components/shared/ui/icons";


type Props = {
    dealsCount: number,
    deliveryCount: number
}
export default function DashBoardSupplierApproval({dealsCount, deliveryCount}:Props){
    return(
        <DashboardMetrics className={cls.approval}>
            <div className={cls.title}>
                <span>Потвердить</span>
                <span>Подтвердите сделки или поставку</span>
            </div>
            <div className={cls.buttons}>
                <Link href={'/'}>
                    <div className={cls.count}>
                        <span>{dealsCount}</span>
                        <span>Сделки</span>
                    </div>
                    <ChevronRightWhiteIcon />
                </Link>
                <Link href={'/'}>
                    <div className={cls.count}>
                        <span>{deliveryCount}</span>
                        <span>Поставки</span>
                    </div>
                    <ChevronRightWhiteIcon />
                </Link>
            </div>
        </DashboardMetrics>
    )
}