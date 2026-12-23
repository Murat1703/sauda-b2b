import cls from './DeliveriesList.module.css'
import type { DeliveriesTabFilter } from '@/components/modules/types/deliveries.types'
import { useRef, useState } from 'react'
import { TabItem } from '@/components/shared/ui/Tabs'
import Tabs from '@/components/shared/ui/Tabs'
import FiltersList from '@/app/(dashboard)/suppliers/_components/SupplierItem/_components/FiltersList'
import { DeliveryItem } from '@/components/modules/types/dashboard.buyer.types'
import Title from '@/components/shared/ui/Title'
import { formatGroupDate } from '@/components/shared/lib/date/formatGroupDate'
import { groupByDate } from '@/components/shared/lib/date/groupByDate'
import StatusBadge from '@/components/shared/ui/StatusBadge'
import { CalendarIcon, ChevronDropDownIcon, CloseCircleIcon, SearchIcon, ShowMoreIcon } from '@/components/shared/ui/icons'
import FilterButton from '@/components/shared/ui/FilterButton'
import { deliveryStatuses } from '@/components/shared/lib/variables'
import type { DeliveryFilters } from '@/components/modules/types/deliveries.types'
import { useClickOutside } from '@/components/modules/hooks/useClickOutside'
import FilterTags from '@/app/(dashboard)/suppliers/_components/FilterTags'
import { ObjectItem } from '@/components/modules/types/objects.type'
import { formatUniversalDate } from '@/components/shared/lib/date/formatUniversalDate'
import { useDrawer } from '@/components/modules/hooks/useDrawer'
import DeliveriesDrawer from '../DeliveriesDrawer'

type tabsListItem = {
    value: string, 
    label: string, 
    count?: number
}
type Props = {
    searchString: string,
    setSearchString: (value:string)=>void;
    deliveries: DeliveryItem[],
    tabsList: TabItem<DeliveriesTabFilter>[],
    activeTab: DeliveriesTabFilter,
    setActiveTab: (tab: DeliveriesTabFilter)=>void, 
    setFilter: <K extends keyof DeliveryFilters>(
        key: K,
        value: DeliveryFilters[K]
    ) => void;
    setStatus: (e:React.MouseEvent<HTMLLIElement>,item:string)=>void, 
    filters: DeliveryFilters, 
    removeStatus: (item:string)=>void,
    resetFilters: () =>void,
    objectsList: ObjectItem[],
    setObject: (e:React.MouseEvent<HTMLLIElement>, id:number)=>void,
    removeObject: (id:number)=>void, 
    setDate: (date:string)=>void,
    deleteDateFrom: ()=>void,
    setDateTo: (date:string)=>void,
    deleteDateTo: ()=>void,
    setQ: (value:string)=>void
}

type groupByDateProps = {
    items: DeliveryItem[],
    date: string,
}

export default function DeliveriesList({searchString, setSearchString, deliveries,tabsList, activeTab, setActiveTab, setStatus, filters, removeStatus, resetFilters, objectsList, setObject, removeObject, setDate, deleteDateFrom, setDateTo, deleteDateTo, setQ}:Props){

    console.log(filters)
    const [showDates, setShowDates] = useState(false)

    const [showStatus, setShowStatus] = useState(false);

    const listRef = useRef<HTMLUListElement>(null)
    useClickOutside(listRef, ()=>setShowStatus(false))

    const objectsListRef = useRef<HTMLUListElement>(null)
    const [showObjectsList, setShowObjectsList] = useState(false)
    useClickOutside(objectsListRef, ()=>setShowObjectsList(false))

    const dateFromRef = useRef<HTMLInputElement>(null)
    const dateToRef = useRef<HTMLInputElement>(null)

   const drawer = useDrawer();

    const handleOpenDrawer = (id:number)=>{
        drawer.open(id)
    }

    const handleCloseDrawer = ()=>{
        drawer.close()
    }

    const handleOpenDrawerTab = (
        id: number,
    ) => {
        drawer.open(id);
    };


    const groupedDeliveries = groupByDate(
        deliveries,
        item => item.planned_date
    );

    const handleToShowStatus = () =>{
        setShowStatus(true)
    }

    const handleToShowDates = () =>{
        setShowDates(true)
    }

    const hasFilter = 
        filters.status.length > 0 
    || filters.object_id.length > 0
    || (Boolean(filters.date_from) ||
    Boolean(filters.date_to))

    const handleShowObjectsList = () => setShowObjectsList(true)

    const handleShowDateFromPickUp = () =>{
        dateFromRef.current?.showPicker()
    }

    const handleShowDateToPickUp = () =>{
        dateToRef.current?.showPicker()
    }

    return(
        <>
        <div className={cls.deliveriesList}>
            <Tabs 
                items={tabsList}
                value={activeTab}
                onChange={setActiveTab}
            />
            <FiltersList>
                <div className={cls.filtersLeft}>
                    <FilterButton onClick={handleToShowStatus}>
                        <span>Статусы</span>
                        <ChevronDropDownIcon />
                        {showStatus && 
                        <ul className={cls.list} ref={listRef}>
                            {deliveryStatuses.map((status)=>(
                                <li key={status.value} onClick={(e)=>(setStatus(e, status.value))}>
                                    {status.label}
                                </li>
                            ))}
                        </ul>
                        }
                    </FilterButton>
                    <FilterButton onClick={handleShowObjectsList}>
                        <span>Объекты</span>
                        <ChevronDropDownIcon />
                        {showObjectsList && 
                        <ul className={cls.list} ref={objectsListRef}>
                            {objectsList.map((object)=>(
                                <li key={object.id} onClick={(e)=>(setObject(e, object.id))}>
                                    {object.display_name}
                                </li>
                            ))}
                        </ul>
                        }
                    </FilterButton>
                    {!showDates && 
                    <FilterButton onClick={handleToShowDates}>
                        <span>Период</span>
                        <CalendarIcon />
                    </FilterButton>}
                    {showDates &&
                    <>
                    <FilterButton onClick={handleShowDateFromPickUp}>
                        <span>{filters.date_from ?? 'Введите дату от'}</span>
                        <CalendarIcon />
                        <input 
                            className={cls.dateValue}
                            ref={dateFromRef}
                            type='date'
                            max={filters.date_to?? ''}
                            value={filters.date_from ?? ''}
                            onChange={(e)=>setDate(e.target.value)}
                        />
                    </FilterButton>
                    <FilterButton onClick={handleShowDateToPickUp}>
                        <span>Введите дату до </span>
                        <CalendarIcon />
                        <input 
                            className={cls.dateValue}
                            ref={dateToRef}
                            type='date'
                            min={filters.date_from?? ''}
                            value={filters.date_to ?? ''}
                            onChange={(e)=>setDateTo(e.target.value)}
                        />
                    </FilterButton>
                    </> }
                </div>
                <div className={cls.filterByNum}>
                    <div className={cls.searchBy}>
                        <span>По № доставки</span>
                        <ChevronDropDownIcon />
                    </div>
                    <input className={cls.input} value={filters.q ?? '' } onChange={(e)=>setQ(e.target.value)}/>
                    <SearchIcon />
                </div>
            </FiltersList>
            {hasFilter && 
            <FilterTags>
                {filters.status && 
                filters.status.map((status)=>(
                    <button key={status} onClick={()=>removeStatus(status)}>
                        <div>
                            <span>Статус:</span>
                            <span>{deliveryStatuses.find(item=>item.value == status)?.label}</span>
                        </div>
                        <CloseCircleIcon />
                    </button>
                ))}
                {filters.object_id && 
                filters.object_id.map((object, index)=>(
                    <button key={index} onClick={()=>removeObject(object)}>
                        <div>
                            <span>Объект:</span>
                            <span>{objectsList.find(item=>item.id == object)?.display_name}</span>
                        </div>
                        <CloseCircleIcon />
                    </button>
                ))}
                {(filters.date_from && filters.date_to) &&                 
                    <button >
                        <div>
                            <span>Период:</span>
                            <span>{formatUniversalDate(filters.date_from)} - {formatUniversalDate(filters.date_to)}</span>
                        </div>
                        <CloseCircleIcon />
                    </button>
                }
                <button onClick={resetFilters}>
                    Очистить
                </button>
            </FilterTags>}
            <div className={cls.listContent}>
                {groupedDeliveries.map((deliveryItem:groupByDateProps, index:number)=>(
                    <div key={index} className={cls.groupItem}>
                        <Title as='h3' size='md'>
                            {formatGroupDate(deliveryItem.date)}
                        </Title>
                        {deliveryItem.items.map((item, idx)=>(
                            <div key={idx} onClick={()=>handleOpenDrawer(item.id)}>
                                <table className={cls.table}>
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Дата</th>
                                            <th>Время</th>
                                            <th>Объект</th>
                                            <th>Поставщик</th>
                                            <th>Позиций</th>
                                            <th>Статус</th>
                                            <th></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>{item.number}</td>
                                            <td>{item.planned_date}</td>
                                            <td>{item.time_from}-{item.time_to}</td>
                                            <td>{item.object.display_name}</td>
                                            <td>{item.counterparty.name}</td>
                                            <td>{item.items_count}</td>
                                            <td>
                                                <StatusBadge status={item.status}/>
                                            </td>
                                            <td>
                                                <ShowMoreIcon/>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                        ))}
                    </div>
                ))}
            </div>

        </div>
        {drawer.id!==null && (
        <DeliveriesDrawer key={drawer.id} id={drawer.id} onClose={handleCloseDrawer}/>)
        }
        </>
    )
}