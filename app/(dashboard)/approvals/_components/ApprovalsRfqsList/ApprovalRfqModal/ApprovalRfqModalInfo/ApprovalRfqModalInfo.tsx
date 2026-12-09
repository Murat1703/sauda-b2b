
import Title from '@/components/shared/ui/Title'
import cls from './ApprovalRfqModalInfo.module.css'
import { CheckIcon, ChevronDropDownIcon } from '@/components/shared/ui/icons'
import { ApprovalRfqs } from '@/components/modules/types/approvals.types'
import { formatDateTime } from '@/components/shared/lib/date/formatDateTime'
import StatusBadge from '@/components/shared/ui/StatusBadge'
import { formatNumber } from '@/components/shared/lib/counts/formatNumber'
import { RfqsItem } from '@/components/modules/types/rfqs.types'

type Props = {
    rfq: RfqsItem
}
export default function ApprovalRfqModalInfo({rfq}:Props){
    return(
        <div className={cls.info}>
            <div className={cls.title}>
                <Title as='h4' size='md'>
                    О заявке
                </Title>
                <button>
                    <ChevronDropDownIcon />
                </button>
            </div>
            <div className={cls.content}>
                <div className={cls.tablesWrapper}>
                    <div className={cls.left}>
                        <div className={cls.aboutInfo}>
                            <div className={cls.aboutInfoHeader}>
                                <span>Данные заявки</span>
                            </div>
                            <ul className={cls.infoList}>
                                <li>
                                    <span>ID заявки</span>
                                    <span>{rfq.number}</span>
                                </li>
                                <li>
                                    <span>Дата публикации</span>
                                    <span>{formatDateTime(rfq.created_at)}</span>
                                </li>
                                <li>
                                    <span>Город, регион</span>
                                    <span>{rfq.city}</span>
                                </li>
                                <li>
                                    <span>Уточнение</span>
                                    <span>{rfq.city}</span>
                                </li>
                                <li>
                                    <span>Заявку создал</span>
                                    <span>{rfq.responsible.short_name}({rfq.responsible.role_label})</span>
                                </li>
                                <li>
                                    <span>Отвественный</span>
                                    <span>{rfq.responsible.short_name}({rfq.responsible.role_label})</span>
                                </li>
                            </ul>
                        </div>
                        <div className={cls.aboutInfo}>
                            <div className={cls.aboutInfoHeader}>
                                <span>Согласование</span>
                            </div>
                            <ul className={cls.approvalList}>
                                {rfq.approval.steps?.map((item, index)=>(
                                <li key={index}>
                                    <div className={`${cls.iconWrapper} ${item.status == 'pending'? cls.pendingStatus: ''}`}>
                                        {item.status == 'pending' && <CheckIcon />}
                                    </div>
                                    <div className={cls.personalInfo}>
                                        <div>
                                            <span>
                                                {item.member.short_name}
                                            </span>
                                            <span>
                                                {formatDateTime(rfq.created_at)}
                                            </span>
                                        </div>
                                        <span>
                                            {item.member.role_label}
                                        </span>
                                    </div>
                                </li>
                                ))}


                            </ul>
                        </div>
                    </div>
                    <div className={cls.aboutInfo}>
                        <div className={cls.aboutInfoHeader}>
                            <span>Текущий статус</span>
                        </div>
                        <ul className={`${cls.infoList} ${cls.statusList}`}>
                            <li>
                                <span>Статус</span>
                                <StatusBadge status={rfq.status}/>
                            </li>
                            <li>
                                <span>Даты приема откликов</span>
                                <span>
                                </span>
                            </li>
                            <li>
                                <span>Отбор победителей</span>
                                <span>В назначенный день
                                </span>
                            </li>
                            <li>
                                <span>Дата подведения итогов</span>
                                <span>В назначенный день
                                </span>
                            </li>
                            <li>
                                <span>Бюджет</span>
                                <span>{formatNumber(rfq.budget)}
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className={cls.aboutInfo}>
                    <div className={cls.aboutInfoHeader}>
                        <span>Категории</span>
                    </div>
                    <div className={cls.categories}>
                        {rfq.categories.map((item, index)=>
                            <span key={index}>
                                {item.name}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}