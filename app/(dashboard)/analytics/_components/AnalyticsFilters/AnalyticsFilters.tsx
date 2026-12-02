import { ChevronDropDownIcon } from '@/components/shared/ui/icons'
import cls from './AnalyticsFilters.module.css'

type Period = 'all' | 'year' | 'month' | 'custom';

type Props = {
    activePeriod: Period;
    onChange: (period: Period) => void;
}

export default function AnalyticsFilters({activePeriod,onChange}:Props){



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
        </div>
    )
}