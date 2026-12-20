import cls from './AddRfqsInfo.module.css'
import Title from "@/components/shared/ui/Title"
import { useState } from "react"
import CategoriesTree from "../../CategoriesTree"
import { Category } from "@/components/modules/types/categories.types"
import { useObjects } from "@/components/modules/hooks/useObjects"
import { useCategories } from "@/components/modules/hooks/useCategories"
import { ChevronDropDownIcon, CloseCircleIcon, MenuIcon } from '@/components/shared/ui/icons'
import { useFormContext } from 'react-hook-form'
import { RfqsDraft } from '@/components/modules/types/rfq-form.types'
import AddRfqsObjectsList from '../../AddRfqsObjectsList'
import { ObjectItem } from '@/components/modules/types/objects.type'
import AddRfqsItem from '../AddRfqsItem'

export default function AddRfqsInfo(){

    const [showCategories, setShowCategories] = useState(false);
    const [selectedCat, setSelectedCat] = useState<Category[]>([])
    const {categories} = useCategories();
    const {objects} = useObjects();
    const [showObjects, setShowObjects] = useState(false); 
    const [selectObject, setSelectObject] = useState<ObjectItem | ''>(''); 

    const { register, watch, setValue } = useFormContext<RfqsDraft>();

    const selectedIds = watch('category_ids');
    const selectObjectId = watch('object_id')


    if (categories.isLoading) return <span>Загрузка...</span>
    if (categories.isError) return <span>{categories.error.message}</span>
    if (!categories.data) return ;
    if (!objects.data) return ;

    const handleShowCategories = () =>{
        setShowCategories(true)
    }

    const handleCloseCategories = () =>{
        setShowCategories(false)
    }

    const handleAddSelectCat = (cat: Category) => {
        setSelectedCat(prev=>[...prev, cat])
        if (selectedIds.includes(cat.id)) return;

        setValue('category_ids', [
            ...selectedIds,
            cat.id
        ], {
            shouldDirty: true,
            shouldValidate: true
        });
    };

    const removeFromSelected = (id: number) => {
        setSelectedCat(prev =>
            prev.filter(item => item.id !== id)
        );
        setValue(
            'category_ids',
            selectedIds.filter(item => item !== id),
            {
                shouldDirty: true,
                shouldValidate: true
            }
        );


    };

    const handleDeleteCat = () =>{
        setSelectedCat([]);

        setValue('category_ids', [], {
            shouldDirty: true,
            shouldValidate: true
        });

    }

    const handleShowObjectsList = () => {
        setShowObjects(true)
    }

    const handleCloseObjectsList = () => {
        setShowObjects(false)
    }

    const handleSelectObject = (item:ObjectItem) =>{
        setSelectObject(item)
        setValue(
            'object_id',
            item.id
        )
    }

    return(
        <AddRfqsItem>
            <Title as='h4' size='md'>
                Основная информация
            </Title>
            <div className={cls.inputItemsList}>
                <div className={cls.inputWrapper}>
                    <div className={cls.top}>
                        <div>                                      <span>Наименование заявки</span>
                            <span>*</span>
                        </div>
                        <span>0/100</span>
                    </div>
                    <input 
                        {...register('title', {
                            required: 'Введите наименование',
                            maxLength: 100
                        })}
                        placeholder='Например: Пополнение материалов и инструментов на объекте' 
                        maxLength={100}
                    />
                </div>
                <div className={cls.inputWrapper}>
                    <div className={cls.top}>
                        <div>                                      <span>Категории</span>
                            <span>*</span>
                        </div>
                        <span onClick={handleDeleteCat}>Очистить</span>
                    </div>
                    <div className={cls.inputWrapperInner}>
                        <div className={cls.categories}>
                            {selectedCat.map((selected, index )=>(
                                <span className={cls.selectedItem} key={`${index}${selected.id}`}>{selected.name}
                                    <button type='button' onClick={() => removeFromSelected(selected.id)}>
                                        <CloseCircleIcon />
                                    </button>
                                </span>
                            ))}
                            <span className={cls.catActionPlaceholder}>Выберите категорию</span>
                        </div>
                        <button onClick={handleShowCategories}type='button' className={cls.showMenuBtn}>
                            <MenuIcon/>
                            <span>Меню</span>
                        </button>
                        {showCategories && 
                        <CategoriesTree 
                            close={handleCloseCategories}
                            categories={categories.data.categories}
                            select={handleAddSelectCat}
                        />
                        }
                    </div>
                </div>
                <div className={cls.objectInfo}>
                            <div className={cls.inputWrapper}>
                                <div className={cls.top}>
                                    <div>
                                        <span>Объект</span>
                                        <span>*</span>
                                    </div>
                                </div>
                                <div className={cls.object} onClick={handleShowObjectsList}>
                                    <span>{selectObject? selectObject.name:  'Выберите объект'}</span>
                                    <ChevronDropDownIcon />
                                    {showObjects &&
                                    <AddRfqsObjectsList 
                                    objects={objects.data.data}
                                    onClose={handleCloseObjectsList}
                                    setSelect={handleSelectObject}
                                    />}
                                </div>
                                
                            </div>
                            <div className={cls.inputWrapper}>
                                <div className={cls.top}>
                                    <div>
                                        <span>Дополнительно о объекте</span>
                                        <span></span>
                                    </div>
                                </div>
                                <input placeholder='Очередь, блок, №склада'/>
                            </div>
                </div>

            </div>
        </AddRfqsItem>

    )
}