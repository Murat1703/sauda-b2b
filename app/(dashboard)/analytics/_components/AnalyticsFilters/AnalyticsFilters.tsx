import { ChevronDropDownIcon } from '@/components/shared/ui/icons'
import cls from './AnalyticsFilters.module.css'


export default function AnalyticsFilters(){
    return(
        <div className={cls.analyticsFilters}>
            <div className={cls.filtersTabs}>
                <button className={cls.active}>
                    <span>Все время</span>
                </button>
                <button>
                    <span>Год</span>
                </button>
                <button>
                    <span>Месяц</span>
                </button>
                <button>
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