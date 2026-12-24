import { AddObjectParams, ObjectItem } from '@/components/modules/types/objects.type'
import cls from './ObjectItemModal.module.css'
import Title from '@/components/shared/ui/Title'
import { ChevronDropDownIcon, ClockIcon, CloseIcon } from '@/components/shared/ui/icons'
import { useAddObject, useEditObject, useObjects } from '@/components/modules/hooks/useObjects'
import { object_types, object_time } from '@/components/shared/lib/object_types/object_types'
import { useRef, useState } from 'react'
import { handleBuildComplete } from 'next/dist/build/adapter/build-complete'
import SnackBar from '@/components/shared/ui/SnackBar/SnackBar'
import { useClickOutside } from '@/components/modules/hooks/useClickOutside'

type ObjectType = {
    value: string, 
    label: string
}
type Props = {
    types: ObjectType[],
    objectItem?: ObjectItem,
    onClose: ()=>void
}
export default function ObjectItemModal({types,objectItem, onClose}:Props){

    
    const {addObject} = useAddObject();
    const {editObject} = useEditObject();

    const typesRef = useRef<HTMLUListElement>(null)

    const [isActive, setIsActive] = useState(objectItem?.status.value == 'active'? 1 : 0)

    console.log(objectItem)

    const [form, setForm] = useState<AddObjectParams>({
        type: objectItem?.type ?? 'residential_complex',
        name: objectItem?.name ?? '',
        city: objectItem?.city ?? '',
        address: objectItem?.address ?? '',
        map_url: objectItem?.map_url ?? '',
        acceptance_hours: objectItem?.acceptance_hours ?? '09:00 - 18:00'
    });

    const [showHours, setShowHours] = useState(false)
    const [showTypes, setShowTypes ] = useState(false)
    useClickOutside(typesRef, ()=>setShowTypes(false))


    const [showSnackBar, setShowSnackBar] = useState(false)

    const isFormValid = Object.values(form).every(
        value => value!==null && value.trim() !== ''
    );

    const handleAddObject = () =>{
        if (isFormValid == true) {
        addObject.mutate(form , {
            onSuccess: () => {
                handleShowSnackBar()
            }
        })} else {
            window.alert('Заполните все необходимые поля')
        }
    }

    const handleEditObject = () =>{
        if (!objectItem) return;

        if (isFormValid == true) {
        editObject.mutate({
            id: objectItem?.id,
            params: form
        } , {
            onSuccess: () => {
                handleShowSnackBar()
            }
        })} else {
            window.alert('Заполните все необходимые поля')
        }

    }


    const handleShowSnackBar = () =>(
        setShowSnackBar(true)
    )

    const handleCloseSnackBar = () =>(
        setShowSnackBar(false)
    )

    const handleShowTypes =() =>setShowTypes(true)

    const handleSelectType = (e:React.MouseEvent<HTMLLIElement>, value: string) => {
        setForm(prev => ({
            ...prev,
            type: value
        }));
        e.stopPropagation();
        setShowTypes(false);
    };

    return(
        <>
        <div className={cls.modalWrapper} onClick={onClose}>
            <div className={cls.modalInner} onClick={(e)=>(e.stopPropagation())}>
                <div className={cls.modalTitle}>
                    <Title as='h3' size='md'>
                        {objectItem ? 'Редактировать объект': 'Добавить объект'}
                    </Title>
                    <button onClick={onClose}>
                        <CloseIcon />
                    </button>
                </div>
                <div className={cls.modalContent}>
                    {objectItem && 
                    <div className={cls.item}>
                        <div className={cls.labelBlock}>
                            <span>Статус</span>
                            <span>*</span>
                        </div>
                        <div className={cls.statuses}>
                            <button className={isActive==1? cls.active: ''} onClick={()=>setIsActive(1)}>
                                <span>Активный </span>
                            </button>
                            <button className={isActive==0? cls.active: ''} onClick={()=>setIsActive(0)}>
                                <span>В архиве </span>
                            </button>
                        </div>
                    </div>}
                    <div className={cls.item}>
                        <div className={cls.labelBlock}>
                            <span>Тип</span>
                            <span>*</span>
                        </div>
                        <button onClick={handleShowTypes}>
                            <span>
                                {types?.find(item => item.value === form.type)?.label ?? 'Выберите тип'}
    
                            </span>
                            <ChevronDropDownIcon/>
                            {showTypes && 
                            <ul className={cls.dropDown} ref={typesRef}>
                                {types.map((item)=>(
                                    <li key={item.value} onClick={(e)=>handleSelectType(e,item.value)}>
                                        {item.label}
                                    </li>
                                ))}
                            </ul>
                            }
                        </button>
                    </div>
                    <div className={cls.item}>
                        <div className={cls.labelBlock}>
                            <span>Наименование</span>
                            <span>*</span>
                        </div>
                        <input 
                            placeholder='Введите наименование' 
                            value={form.name} 
                            onChange={(e) => setForm(prev => ({
                                ...prev,
                                name: e.target.value
                            }))}
                            required
                        />
                    </div>
                    <div className={cls.item}>
                        <div className={cls.labelBlock}>
                            <span>Часы приемки товара</span>
                            <span>*</span>
                        </div>
                        <button onClick={()=>setShowHours(true)}>
                            <span>{form.acceptance_hours}</span>
                            <ClockIcon />
                        </button>
                        {showHours &&
                        <ul className={cls.hoursList}>
                            {object_time.map((item, index)=>(
                                <li key={index} onClick={()=>{setForm(prev=>({
                                    ...prev,
                                    acceptance_hours: item
                                })); setShowHours(false)}}>
                                    {item}
                                </li>
                            ))}
                        </ul>
                        }
                    </div>
                    <div className={cls.item}>
                        <div className={cls.labelBlock}>
                            <span>Город</span>
                            <span>*</span>
                        </div>
                        <input placeholder='Введите город' value={form.city == null? '':form.city} onChange={(e)=>setForm(prev=>({
                            ...prev,
                            city: e.target.value
                        }))}/>
                    </div>
                    <div className={cls.item}>
                        <div className={cls.labelBlock}>
                            <span>Адрес</span>
                            <span>*</span>
                        </div>
                        <input 
                            placeholder='Введите адрес' 
                            onChange={(e) => setForm(prev => ({
                                ...prev,
                                address: e.target.value
                            }))}
                        />
                    </div>
                    <div className={cls.item}>
                        <div className={cls.labelBlock}>
                            <span>Ссылка в 2GIS</span>
                            <span>*</span>
                        </div>
                        <input placeholder='Введите ссылку в 2Гис' 
                            onChange={(e) => setForm(prev => ({
                                ...prev,
                                map_url: e.target.value
                            }))}
                        />
                    </div>
                </div>
                <div className={cls.modalFooter}>
                    {!objectItem ?
                    <button className={cls.modalSubmitBtn} onClick={handleAddObject}>
                        Добавить объект
                    </button>:
                    <div className={cls.editBtns}>
                        <button onClick={onClose}>
                            <span>Отмена</span>
                        </button>
                        <button className={cls.editBtn} 
                            onClick={handleEditObject}
                        >
                            <span>Сохранить</span>
                        </button>
                    </div>
                    }
                </div>
            </div>
        </div>
        {showSnackBar && <SnackBar text='Объект успешно добавлен' onClose={handleCloseSnackBar}/>}
        </>
    )
}