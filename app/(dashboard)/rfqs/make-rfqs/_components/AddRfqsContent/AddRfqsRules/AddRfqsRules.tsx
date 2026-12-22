import { ChevronDropDownIcon } from '@/components/shared/ui/icons'
import AddRfqsItem from '../AddRfqsItem'
import cls from './AddRfqsRules.module.css'
import Title from '@/components/shared/ui/Title'
import Switcher from '@/components/shared/ui/Switcher'
import { useRef, useState } from 'react'
import type { RfqsDraft } from '@/components/modules/types/rfq-form.types'
import { useFormContext, useWatch } from 'react-hook-form'
import { useClickOutside } from '@/components/modules/hooks/useClickOutside'


type DocumentType = {
    value: string, 
    label: string
}
type RulesProps = {
    document_types: DocumentType[], 
    rfq_type: DocumentType[]
}
export default function AddRfqsRules({document_types, rfq_type}:RulesProps){

    // const[summaryMode, setSummaryMode] = useState('fixed_day')
    // const[budgetMode, setBudgetMode] = useState<number | null>( null)
    const[showDocumentTypes, setShowDocumentTypes] = useState(false)
    const[document_type, setDocumentType] = useState<DocumentType>({value: '', label: 'Запрос предложений'})
    const { setValue, register, control, formState: { errors } } = useFormContext<RfqsDraft>();

    // console.log('errors', errors)

    const summaryMode = useWatch({
        control,
        name: 'summary_mode'
    });

    const budget = useWatch({
        control,
        name: 'budget'
    });

    const hasBudget = budget != null;


    const handleChangeSummaryMode = (item: RfqsDraft['summary_mode']) => {
        setValue('summary_mode', item, {
            shouldDirty: true,
            shouldValidate: true
        });
    };

    const handleChangeBudgetMode = (enabled: boolean) => {
        setValue('budget', enabled ? budget ?? 0 : null, {
            shouldDirty: true,
            shouldValidate: true
        });
    };
    const handleShowDocumentTypes = () =>{
        setShowDocumentTypes(true)
    }
    const handleCloseDocumentTypes = () =>{
        setShowDocumentTypes(false)
    }

    const handleSelectDocumentType = (e:React.MouseEvent<HTMLLIElement>,item:DocumentType) =>{
        e.stopPropagation()
        setDocumentType(item);
        handleCloseDocumentTypes()
    }

    const ref = useRef<HTMLUListElement>(null)

    useClickOutside(ref, handleCloseDocumentTypes)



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
                        <div className={cls.rfqsRuleType} onClick={handleShowDocumentTypes}>
                            <span>{document_type.label}</span>
                            <button>
                                <ChevronDropDownIcon />
                            </button>
                            {showDocumentTypes && 
                                <ul className={cls.documentTypesList} ref={ref}>
                                    {rfq_type.map((item)=>
                                    <li key={item.value} onClick={(e)=>handleSelectDocumentType(e,item)}>{item.label}</li>
                                    )}
                                </ul>
                            }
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
                                <input 
                                    placeholder='0' 
                                    min={0}
                                    {...register('summary_days', {
                                        setValueAs: (value) => {
                                            if (value === '') return 0;
                                            return Number(value);
                                        }
                                    })}

                                />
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
                        <button type='button'  className={!hasBudget ? cls.active: ''} onClick={()=>handleChangeBudgetMode(false)}>
                            Без бюджета
                        </button>
                        <button type='button'  className={hasBudget ? cls.active: ''} onClick={()=>handleChangeBudgetMode(true)}>
                            C бюджетом
                        </button>
                    </div>
                    {hasBudget && 
                    <div className={cls.rfqsRuleWrapper}>
                            <div className={cls.top}>
                                <div>
                                    <span>Введите сумму бюджета</span>
                                    <span>*</span>
                                </div>
                            </div>
                            <button type='button' className={cls.budgetSummInputBtn}>
                                <input 
                                    type="number"
                                    placeholder="0"
                                    min={0}
                                    {...register('budget', {
                                        setValueAs: (value) => {
                                            if (value == null) return null;
                                            if (value === '') return 0;

                                            return Number(value);

                                        }
                                    })}
                                />

                            </button>
                    </div>}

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