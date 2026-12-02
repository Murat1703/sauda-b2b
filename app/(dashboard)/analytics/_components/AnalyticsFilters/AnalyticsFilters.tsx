import { ChevronDropDownIcon } from '@/components/shared/ui/icons'
import cls from './AnalyticsFilters.module.css'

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
    return(
        <div className={cls.analyticsFilters}>
            <div className={cls.filtersTabs}>
                <button className={activePeriod == "all" ? cls.active: ""} onClick={()=>{   
                    onChange("all");
                }}>
                    <span>Все время</span>
                </button>
                <button className={activePeriod=="year" ? cls.active: ""}  onClick={()=>{   
                    onChange("year");
                }}>
                    <span>Год</span>
                </button>
                <button className={activePeriod=="month" ? cls.active: ""}  onClick={()=>{   
                    onChange("month");
                }}>
                    <span>Месяц</span>
                </button>
                <button className={activePeriod=="custom" ? cls.active: ""} onClick={()=>{   
                    onChange("custom");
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
                                changeDateTo(e.target.value);
                            }}
                        />
                    </div>
            </div>
            }
        </div>
    )
}