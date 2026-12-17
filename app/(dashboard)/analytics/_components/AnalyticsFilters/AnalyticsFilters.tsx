import { ChevronDropDownIcon } from '@/components/shared/ui/icons'
import cls from './AnalyticsFilters.module.css'
import { useAnalitycFilters } from '@/components/modules/hooks/useAnalitycFilters';

type Period = 'all' | 'year' | 'month' | 'custom';

type Props = {
    activePeriod: Period;
    onChange: (period: Period) => void;
    dateFrom: string,
    dateTo: string,
    changeDateFrom: (dateFrom: string) =>void,
    changeDateTo: (dateTo: string) => void,
}

export default function AnalyticsFilters({activePeriod,onChange,dateFrom, dateTo, changeDateFrom, changeDateTo}:Props){

    const {filters, setFilters, resetFilters
    } =  useAnalitycFilters()


    return(
        <div className={cls.analyticsFilters}>
            <div className={cls.filtersTabs}>
                <button className={activePeriod == "all" ? cls.active: ""} onClick={()=>{   
                    onChange("all");
                    setFilters({
                        period: 'all',
                        from: null,
                        to: null
                    })
                }}>
                    <span>Все время</span>
                </button>
                <button className={activePeriod=="year" ? cls.active: ""}  onClick={()=>{   
                    onChange("year");
                    setFilters({
                        period: 'year',
                        from: null,
                        to: null
                    })
                }}>
                    <span>Год</span>
                </button>
                <button className={activePeriod=="month" ? cls.active: ""}  onClick={()=>{   
                    onChange("month");
                    setFilters({
                        period: 'month',
                        from: null,
                        to: null
                    })
                }}>
                    <span>Месяц</span>
                </button>
                <button className={activePeriod=="custom" ? cls.active: ""} onClick={()=>{   
                    onChange("custom");
                    setFilters({
                        period: 'custom',
                        from: null,
                        to: null
                    })
                }}>
                    <span>Период</span>
                </button>
            </div>
            <button className={cls.objectsBtn}>
                <span>Объекты: Все</span>
                <div>
                    <ChevronDropDownIcon />
                </div>
            </button>
            {activePeriod == 'custom' && 
            <div className={cls.datePickerWrapper}>
                    <div>
                        <span>От</span>
                        <input 
                            type='date'             
                            value={dateFrom}
                            max={dateTo || undefined}
                            onChange={(e) => {
                                setFilters({
                                    period: 'custom',
                                    from: e.target.value,
                                    to: null
                                })
                                changeDateFrom(e.target.value)
                            }}
                        />
                    </div>
                    <div>
                        <span>До</span>
                        <input 
                            type='date'             
                            value={dateTo}
                            min={dateFrom || undefined}
                            onChange={(e) => {
                                setFilters({
                                    period: 'custom',
                                    from: dateFrom,
                                    to: e.target.value
                                })
                                changeDateTo(e.target.value);
                            }}
                        />
                    </div>
            </div>
            }
        </div>
    )
}