import { useDeals, useSupplierDeals } from "@/components/modules/hooks/useDeals"
import cls from './SupplierDeals.module.css'
import { useQueryTab } from "@/components/modules/hooks/useQueryTab";
import { dealTabFilter, tabs } from "./supplierDealsTabs.config";
import Tabs from "@/components/shared/ui/Tabs";
import FiltersList from "@/app/(dashboard)/suppliers/_components/SupplierItem/_components/FiltersList";
import FilterButton from "@/components/shared/ui/FilterButton";
import { CalendarIcon, ChevronDropDownIcon, FilterNewIcon, SearchIcon } from "@/components/shared/ui/icons";
import EmptyDeals from "../EmptyDeals";
import DealsList from "../DealsPageList/DealsList";
import SupplierDealsList from "../SupplierDealsList";
import Pagination from "@/components/shared/ui/Pagination";
import { useFilters } from "@/components/modules/hooks/useFilters";
import { useSupplierFilters } from "@/components/modules/hooks/useSupplierFilters";
import { useSupplierDealsFilters } from "@/components/modules/hooks/useSupplierDealsFilters";

export default function SupplierDeals(){


    const { activeTab, setActiveTab } = useQueryTab(
        'all',
        dealTabFilter,
    );

    const {filters, setFilter, resetFilters} = useSupplierDealsFilters();
    const {deals} = useSupplierDeals({
        tab: activeTab,
        per_page: filters.per_page,
        page: filters.page
    }
    );

    const tabsList = tabs.map(tab => ({
        ...tab,
        count: deals.data?.tabs?.[tab.value] ?? 0
    }));



    if (deals.isLoading) return <span>Загрузка...</span>
    if (deals.isError) return <span>{deals.error.message}</span>
    if (!deals.data) return 

    const handlePageChange = (int:number)=>(
        setFilter('page', int)
    )
    const handlePerPageChange = (int:number)=>(
        setFilter('per_page', int)
    )

    console.log(deals.data)

    return(
        <div className={cls.supplierDealsWrapper}>
            <Tabs 
                items={tabsList}
                value={activeTab}
                onChange={setActiveTab}
            />
            <FiltersList className={deals.data.data.length==0 ? cls.empty: ''}>
                <div className={cls.left}>
                    <FilterButton>
                        <FilterNewIcon/>
                        <span>Сначала новые</span>
                    </FilterButton>
                    <FilterButton>
                        <span>Регион</span>
                        <ChevronDropDownIcon />
                    </FilterButton>
                    <FilterButton>
                        <span>Статусы</span>
                        <ChevronDropDownIcon />
                    </FilterButton>
                    <FilterButton>
                        <span>Закупщик</span>
                        <ChevronDropDownIcon />
                    </FilterButton>
                    <FilterButton>
                        <span>Период</span>
                        <CalendarIcon />
                    </FilterButton>

                </div>
                <div className={cls.search}>
                    <div>
                        <span>По № сделки</span>
                        <ChevronDropDownIcon/>
                    </div>
                    <input placeholder="Поиск"/>
                    <SearchIcon/>
                </div>
            </FiltersList>

            {deals.data.data.length==0 && <EmptyDeals />}
            {deals.data.data.length!==0 && <SupplierDealsList deals={deals.data.data} />}
            <Pagination 
                perPage={filters.per_page}
                lastPage={deals.data.last_page}
                currentPage={filters.page}
                onPageChange={handlePageChange}
                onPerPageChange={handlePerPageChange}
            />
        </div>
    )
}