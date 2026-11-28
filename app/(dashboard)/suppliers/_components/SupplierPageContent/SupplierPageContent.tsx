
'use client'

import cls from '../../SuppliersPage.module.css'
import Title from "@/components/shared/ui/Title"
import Button from "@/components/shared/ui/Button"
import { ChevronDropDownIcon, EmailIconWhite, RecommendedIcon,  SearchOpacityIcon } from '@/components/shared/ui/icons';
import PageContent from "@/components/shared/ui/PageContent";
import { useQueryTab } from '@/components/modules/hooks/useQueryTab';
import Tabs from '@/components/shared/ui/Tabs';
import { tabs, supplierFilters } from "../../suppliers.config";
import { useSuppliers } from '@/components/modules/hooks/useSuppliers';
import SuppliersList from "../SuppliersList";
import FiltersList from "../SupplierItem/_components/FiltersList";
import FilterButton from '@/components/shared/ui/FilterButton';
import { useSupplierFilters } from '@/components/modules/hooks/useSupplierFilters';
import Switcher from '@/components/shared/ui/Switcher';



export default function SupplierPageContent(){

    const { activeTab, setActiveTab } = useQueryTab(
        'all',
        supplierFilters,
    );
    
  const {filters, setFilter, resetFilters} = useSupplierFilters();

  const { data, isLoading, error } = useSuppliers(activeTab, filters);
  if (!data) return


  const supplierTabs = tabs.map(tab => ({
      ...tab,
      count: data?.tabs[tab.value] ?? 0,
  }));


    return(
        <>
        <div className={cls.suppliersTitleBlock}>
          <Title as='h1' size='xl'>
            Поставщики
          </Title>
          <Button>
            <EmailIconWhite />
            <span>Пригласить поставщика</span>
          </Button>
        </div>
        <PageContent>
          <Tabs 
              items={supplierTabs}
              value={activeTab}
              onChange={setActiveTab}
          />
          <FiltersList>
            <div className={cls.filtersButtons}>
              <FilterButton
                active={filters.recommended}
                onClick={() =>
                    setFilter(
                        'recommended',
                        !filters.recommended
                    )
                }

              >
                <RecommendedIcon />
                <span>Рекомендуемые</span>
              </FilterButton>
              <FilterButton>
                <span>Категории</span>
                <div>
                  <ChevronDropDownIcon />
                </div>
              </FilterButton>
              <FilterButton>
                <span>Регион</span>
                <div>
                  <ChevronDropDownIcon />
                </div>
              </FilterButton>
              <div className={cls.recommendedBtn}>
                <Switcher />
                <span>С кем уже работали</span>
              </div>
            </div>
            <div className={cls.filterSearch}>
              <div className={cls.filterSearchBy}>
                <span>По БИН</span>
                <div className={cls.iconWrapper}><ChevronDropDownIcon /></div>                
              </div>
              <div className={cls.filterSearchInput}>
                <input placeholder='Поиск'/>
              </div>
              <div className={cls.filterSearchIcon}>
                <SearchOpacityIcon />
              </div>
            </div>
          </FiltersList>
          <SuppliersList suppliers={data.data} isLoading={isLoading}/>
        </PageContent>
        </>
    )
}