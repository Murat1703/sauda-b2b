import { ChevronDropDownIcon } from '@/components/shared/ui/icons'
import AddRfqsItem from '../AddRfqsItem'
import cls from './AddRfqsRules.module.css'
import Title from '@/components/shared/ui/Title'
import Switcher from '@/components/shared/ui/Switcher'
import { useState } from 'react'
import type { RfqsDraft } from '@/components/modules/types/rfq-form.types'
import { useFormContext } from 'react-hook-form'

export default function AddRfqsRules(){

    const[summaryMode, setSummaryMode] = useState('fixed_day')
    const[budgetMode, setBudgetMode] = useState<number | null>( null)
    const { setValue } = useFormContext<RfqsDraft>();

    const handleChangeSummaryMode = (item:string | 'fixed')=>{
        setSummaryMode(item);
        setValue('summary_mode', item, {
            shouldDirty: true,
            shouldValidate: true
        })
    }
    const handleChangeBudgetMode = (item:number | null)=>{
        setBudgetMode(item);
        setValue('budget', item, {
            shouldDirty: true,
            shouldValidate: true
        })
    }



    return(
        <AddRfqsItem>
            <Title as='h4' size='md'>
                Правила проведения закупки
            </Title>
            <div className={cls.rulesContent}>
                <div className={cls.rfqsType}>
                    <div className={cls.rfqsRuleWrapper}>
                        <div className={cls.top}>
                            <div>
                                <span>Тип заявки</span>
                                <span>*</span>
                            </div>
                        </div>
                        <div className={cls.rfqsRuleType}>
                            <span>Запрос предложений</span>
                            <button>
                                <ChevronDropDownIcon />
                            </button>
                        </div>
                    </div>
                    <div className={cls.rfqsDaysRules}>
                        <div className={cls.rfqsRuleWrapper}>
                            <div className={cls.top}>
                                <div>
                                    <span>Подведение итогов</span>
                                    <span>*</span>
                                </div>
                            </div>
                            <div className={cls.rfqsDaysType}>
                                <button type='button'  className={`${summaryMode == 'fixed_day'? cls.active: '' }`} onClick={()=>handleChangeSummaryMode('fixed_day')}>
                                    В опред. день
                                </button>
                                <button type='button' onClick={()=>handleChangeSummaryMode('any_time')} className={`${summaryMode == 'any_time'? cls.active: '' }`}>
                                    В любой момент
                                </button>
                            </div>
                        </div>
                        <div className={`${cls.rfqsRuleWrapper} ${cls.daysCount}`}>
                            <div className={cls.top}>
                                <div>
                                    <span>Срок подведения итогов</span>
                                    <span>*</span>
                                </div>
                            </div>
                            <div className={cls.inputDaysCount}>
                                <input placeholder='0' type='number'/>
                                <span>дней</span>
                            </div>
                        </div>
                        <div className={cls.autoProlongate}>
                            <Switcher />
                            <span>Автопродление</span>
                        </div>
                    </div>
                </div>
                <div className={cls.rfqsBudget}>
                    <Title as='h4' size='md'>
                        Рекомендуемый бюджет
                    </Title>
                    <div className={cls.budgetButtons}>
                        <button type='button'  className={budgetMode==null ? cls.active: ''}  onClick={()=>handleChangeBudgetMode(null)}>
                            Без бюджета
                        </button>
                        <button type='button'  className={budgetMode!==null ? cls.active: ''} data-active={budgetMode!==null} onClick={()=>handleChangeBudgetMode(100)}>
                            C бюджетом
                        </button>
                    </div>
                </div>
                <div className={cls.rfqsSupplierAvailibility}>
                    <Title as='h4' size='md'>
                        Доступность поставщикам
                    </Title>
                    <div className={cls.rfqsSuplierAvailibilityContent}>
                        <Switcher />
                        <span>Допустить к процедуре только выбранных поставщиков</span>
                    </div>
                </div>
            </div>
        </AddRfqsItem>
    )
}