
'use client'

import {useState} from 'react'; 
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
import Pagination from '@/components/shared/ui/Pagination';
import { useCategories } from '@/components/modules/hooks/useCategories';
import FilterTagsCategories from '../FilterTags/FilterTagsCategories';
import {CloseCircleIcon} from '@/components/shared/ui/icons'
import SupplierInviteModal from '../SupplierInviteModal';
import DropDownMenu from '@/components/shared/ui/DropDownMenu/DropDownMenu';
import FilterTags from '../FilterTags';
import { findCategoryById } from '@/components/shared/lib/categories/findCategoryById';
import { useDictionaries } from '@/components/modules/hooks/useDictionaries';

export default function SupplierPageContent(){

  const [perPage, setPerPage] = useState(10);
  const [page, setPage] = useState(1);
  const [showFilterTags, setShowFilterTags] = useState(false);
  const [showSearchBy, setShowSearchBy] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);

  const {dictionaries} = useDictionaries();

  const { activeTab, setActiveTab } = useQueryTab(
        'all',
        supplierFilters,
  );
    
  const {filters, setFilter, resetFilters} = useSupplierFilters();

  const { 
    suppliers: {
      data,
      isLoading, 
      isFetching,
      isError,
      isPlaceholderData,
      error
    }
  } = useSuppliers({
    tab:activeTab,
    page: filters.page,
    per_page: filters.per_page,
    worked_with: filters.worked_with,
    category_id: filters.category_id,
    region_id: filters.region_id,
    search_by: filters.search_by,
    q: filters.q,
  });
  
  const supplierTabs = tabs.map(tab => ({
      ...tab,
      count: data?.tabs[tab.value] ?? 0,
  }));

      const { 
        categories: {
          data: categoriesData,
          isLoading: isCategoriesLoading,
          isError: isCategoriesError,
          isFetching: isCategoriesFetching,
        }
      } = useCategories();

    if (dictionaries.isLoading) return <span>Загрузка...</span>
    if (dictionaries.isError) return <span>{dictionaries.error.message}</span>
    if (!dictionaries.data) return 

    const handlePerPageChange = (value: number) => {
        setPerPage(value);
        setPage(1);
    };




    if (categoriesData==undefined || isCategoriesLoading) return <div>Загрузка...</div>;


    const handleGetCategories = () =>{
      setShowFilterTags(true)
    }
    const handleRemoveCategory = (categoryId: number) => {
      setFilter(
          'category_id',
          (filters.category_id ?? []).filter(id => id !== categoryId)
      );

      setPage(1);
    };

    const handleCloseFilterTags = () =>{
      setShowFilterTags(false)
    } 

    const handleAddCategory = (categoryId:number) =>{
      const selected = filters.category_id ?? [];
      setFilter(
          'category_id',
          selected.includes(categoryId)
              ? selected.filter(id => id !== categoryId)
              : [...selected, categoryId]
      );
      setPage(1)

    }

    const handleSwitcherClick = () => {
      setFilter(
          'worked_with',
          filters.worked_with == 1? 0: 1,
      );
      setPage(1);
    }


    const handleShowInviteModal = () =>{
      setShowInviteModal(true);
    }
    const handleCloseInviteModal = () =>{
      setShowInviteModal(false);
    }

    const handleChangeSearchBy = (value: string) => {
      setFilter(
          'search_by',
          value
      );
      setPage(1);
    }

  const selectedCategories = categoriesData?.categories.filter(
      category => filters?.category_id?.includes(category.id)
  ) ?? [];
  const hasFilter = filters?.category_id?.length > 0

    return(
        <>
        <div className={cls.suppliersTitleBlock}>
          <Title as='h1' size='xl'>
            Поставщики
          </Title>
          <Button onClick={handleShowInviteModal}>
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
          <FiltersList className={data?.data.length == 0 ? cls.disabled: ''}>
            <div className={cls.filtersButtons}>
              <FilterButton onClick={handleGetCategories}>
                <span>Категории</span>
                <div>
                  <ChevronDropDownIcon />
                </div>
                {showFilterTags && 
                <DropDownMenu 
                    categories={categoriesData.categories} 
                    onClose={()=>setShowFilterTags(false)}
                    selectCategory={handleAddCategory}
                />
                }
              </FilterButton>
              <FilterButton>
                <span>Регион</span>
                <div>
                  <ChevronDropDownIcon />
                </div>
              </FilterButton>
              <div className={cls.recommendedBtn}>
                <Switcher onClick={handleSwitcherClick} active={filters.worked_with==1} />
                <span>С кем уже работали</span>
              </div>
            </div>
            <div className={cls.filterSearch}>
              <div className={cls.filterSearchBy} onClick={()=>setShowSearchBy(!showSearchBy)}>
                <span>{filters.search_by === 'bin' ? 'По БИН' : 'По Названию'}</span>
                <div className={cls.iconWrapper}>
                  <ChevronDropDownIcon />
                </div>                
              </div>
              {showSearchBy && 
              <div 
                className={` ${cls.dropDownSearchBy}`}
                onClick={()=>{setShowSearchBy(false)
                  setFilter(
                    'search_by',
                    filters.search_by === 'bin' ? 'name' : 'bin'
                  );
                  setPage(1);
                }}
              >
                <span>
                  {filters.search_by === 'bin' ? 
                  'По Названию' : ' По БИН'}
                </span>
              </div>
              }
              <div className={cls.filterSearchInput}>
                <input 
                  placeholder='Поиск'
                  value={filters.q ?? ''}
                  onChange={(e) =>{ 
                    setFilter('q', e.target.value);
                    setShowSearchBy(false); 
                    setPage(1)}
                  } 
                  />
              </div>
              <div className={cls.filterSearchIcon}>
                <SearchOpacityIcon />
              </div>
            </div>
          </FiltersList>
          {hasFilter && (
            <FilterTags>
              {filters.category_id.length > 0 && 
                filters.category_id.map((cat, index)=>(
                  <button key={index} onClick={()=>handleRemoveCategory(cat)}>
                    <div>
                      <span>Категория</span>
                      <span>
                        {findCategoryById(
                                categoriesData.categories ?? [],
                                cat)?.name ?? cat}
                      </span>
                    </div>
                    <CloseCircleIcon />
                  </button>
                ))
              }
              <FilterButton onClick={()=>resetFilters()}>Очистить</FilterButton>
            </FilterTags>
          )}
          {isError ? (
              <span>{error.message}</span>
          ) : (
              <SuppliersList
                  suppliers={data?.data ?? []}
                  isLoading={isLoading || isPlaceholderData}
              />
          )}
          <Pagination 
            currentPage={page}
            lastPage={data?.last_page ?? 1}
            perPage={perPage}
            onPageChange={setPage}
            onPerPageChange={handlePerPageChange}
          />
        </PageContent>
        {showInviteModal && <SupplierInviteModal onClose={handleCloseInviteModal} />}
        </>
    )
}