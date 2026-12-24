import Title from '@/components/shared/ui/Title'
import cls from './MembersPageModal.module.css'
import { ChevronDropDownIcon, CloseCircleIcon, CloseIcon } from '@/components/shared/ui/icons'
import { useDictionaries } from '@/components/modules/hooks/useDictionaries'
import { useRef, useState, useEffect } from 'react'
import { useClickOutside } from '@/components/modules/hooks/useClickOutside'
import { useObjects } from '@/components/modules/hooks/useObjects'
import { MemberStatus, type MemberForm } from '@/components/modules/types/members.types'
import { useAddMemberItem, useEditMemberItem, useMemberItem } from '@/components/modules/hooks/useMembers'
import SuccessModal from '../SuccessModal'
import { getApiError } from '@/components/shared/api/errrors'
import SnackBar from '@/components/shared/ui/SnackBar/SnackBar'

type Props ={ 
    id?:number,
    onClose: () =>void
} 


export default function MembersPageModal({id,onClose}:Props){

    const {dictionaries} = useDictionaries();
    const {objects} = useObjects();
    const {addMember} = useAddMemberItem();
    const {memberItem} = useMemberItem(id)

    const {editMember} = useEditMemberItem();

    const isEdit = id != null;

    

    const [rolesList, setRolesList] = useState(false)
    const rolesListRef = useRef<HTMLUListElement>(null)
    useClickOutside(rolesListRef, ()=>setRolesList(false))

    const [objectsList, setObjectsList] = useState(false)
    const objectsListRef = useRef<HTMLUListElement>(null)
    useClickOutside(objectsListRef, ()=>setObjectsList(false))

    const [memberForm, setMemberForm] = useState<MemberForm>({
        last_name: memberItem.data?.member.last_name?? '',
        first_name: memberItem.data?.member.first_name?? '',
        middle_name: memberItem.data?.member.middle_name??'',
        phone: memberItem.data?.member.phone?? '',
        role: memberItem.data?.member.role??'',
        objects: memberItem.data?.member.objects?.map(item=>item.id) ?? []
    })
    const member = memberItem.data?.member;
    const initializedId = useRef<number | null>(null);

    useEffect(() => {
        if (id == null || !member || initializedId.current === id) return;
        initializedId.current = id;

        setMemberForm({
            last_name: member.last_name ?? '',
            first_name: member.first_name ?? '',
            middle_name: member.middle_name ?? '',
            phone: member.phone ?? '',
            role: member.role ?? '',
            objects: member.objects?.map(item => item.id) ?? []
        });
    }, [id, member]);

    const [selectedStatus, setStatus] = useState<MemberStatus['status'] | null>(null);

    const status =
        selectedStatus ??
        memberItem.data?.member.status.value ??
        'active';

    const [success, setSuccess] = useState(false)
    const [snackBarText, setSnackBarText] = useState<string | null>(null);

    if (dictionaries.isLoading) return <span>Загрузка...</span>
    if (dictionaries.isError) return <span>{dictionaries.error.message}</span>
    if (!dictionaries.data) return 
    if (objects.isLoading) return <span>Загрузка...</span>
    if (objects.isError) return <span>{objects.error.message}</span>
    if (!objects.data) return 

    if (isEdit ){
    if (memberItem.isLoading) return <span>Загрузка...</span>
    if (memberItem.isError) return <span>{memberItem.error.message}</span>
    if (!memberItem.data) return }


    const handleShowRolesList = () =>{
        setRolesList(true)
    }

    const handleShowObjectsList = () =>{
        setObjectsList(true)
    }

    const handleChange = <K extends keyof MemberForm>(
        key: K,
        value: MemberForm[K]
    ) => {
        setMemberForm(prev => ({
            ...prev,
            [key]: value
        }));
    };
    const handleSelectRole = (
        e: React.MouseEvent<HTMLLIElement>,
        value: string
    ) => {
        e.stopPropagation();
        handleChange('role', value);
        setRolesList(false);
    };

    const handleSelectObject = (
        e: React.MouseEvent<HTMLLIElement>,
        id: number
    ) => {
        e.stopPropagation();
        
        setMemberForm(prev => ({
            ...prev,
            objects: prev.objects.includes(id)
                ? prev.objects.filter(item => item !== id)
                : [...prev.objects, id]
        }));
    };

    const handleRemoveObject = (e:React.MouseEvent<HTMLDivElement>, id:number)=>{
        e.stopPropagation();

        setMemberForm(prev => ({
            ...prev,
            objects: prev.objects.includes(id)
                ? prev.objects.filter(item => item !== id)
                : [...prev.objects, id]
        }));
    }



    const handleAddMember = () =>{
        addMember.mutate(memberForm, {
            onSuccess : ()=>{setSuccess(true)},
            onError: (error)=>{setSnackBarText(getApiError(error))}
        })
    }

    const handleEditMember = () =>{
        if (id == null) return;
        editMember.mutate({
            id,
            params: {
                ...memberForm,
                ...(selectedStatus !== null
                    ? { status: selectedStatus }
                    : {})
                    }
        }, 
        {
            onSuccess: () => {
                setSnackBarText('Данные успешно изменены')
            },
            onError: (error) => {
                setSnackBarText(getApiError(error))
            }
        });
    }

    console.log(memberItem.data)

    return(
        <div className={cls.modalWrapper} onClick={onClose}>
            <div className={cls.modalInner} onClick={(e)=>e.stopPropagation()}>
                <div className={cls.title}>
                    <Title as='h3' size='lg'>
                        {!isEdit ? 'Добавить сотрудника': 'Изменить данные сотрудника'}
                    </Title>
                    <button onClick={onClose}>
                        <CloseIcon />
                    </button>
                </div>
                <div className={cls.content}>
                    {isEdit && 
                    <div className={cls.item}>
                        <div className={cls.labelWrapper}>
                            <span>Статус</span>
                            <span>*</span>
                        </div>
                        <div className={cls.statusBtns}>
                            <button 
                                className={status === 'active' ? cls.active : ''}
                                onClick={() => setStatus('active')}

                            >Активный</button>
                            <button
                                className={status === 'blocked' ? cls.active : ''}
                                onClick={() => setStatus('blocked')}

                            >Заблокирован</button>
                        </div>
                    </div>
                    }
                    <div className={cls.item}>
                        <div className={cls.labelWrapper}>
                            <span>Имя</span>
                            <span>*</span>
                        </div>
                        <input 
                            className={cls.inputItem} 
                            value={memberForm.first_name}
                            onChange={e => handleChange('first_name', e.target.value)}
                        />
                    </div>
                    <div className={cls.item}>
                        <div className={cls.labelWrapper}>
                            <span>Фамилия</span>
                            <span>*</span>
                        </div>
                        <input 
                            className={cls.inputItem}
                            value={memberForm.last_name}
                            onChange={e => handleChange('last_name', e.target.value)}
                        />
                    </div>
                    <div className={cls.item}>
                        <div className={cls.labelWrapper}>
                            <span>Отчество</span>
                        </div>
                        <input 
                            className={cls.inputItem}
                            value={memberForm.middle_name}
                            onChange={e => handleChange('middle_name', e.target.value)}
                        />
                    </div>
                    <div className={cls.item}>
                        <div className={cls.labelWrapper}>
                            <span>Номер телефона</span>
                            <span>*</span>
                        </div>
                        <input 
                            className={cls.inputItem}
                            value={memberForm.phone}
                            onChange={e => handleChange('phone', e.target.value)}
                        />
                    </div>
                    <div className={cls.item}>
                        <div className={cls.labelWrapper}>
                            <span>Роль</span>
                        </div>
                        <button className={cls.roles} onClick={handleShowRolesList}>
                            <span>{memberForm.role ? dictionaries.data.roles.find( item => item.value ==memberForm.role)?.label  : 'Выберите роль'}</span>
                            <ChevronDropDownIcon />
                            {rolesList && 
                            <ul className={cls.dropDown} ref={rolesListRef}>
                                {dictionaries.data.roles.map((role)=>(
                                    <li key={role.value} onClick={(e)=>handleSelectRole(e, role.value)}>
                                        {role.label}
                                    </li>
                                ))}
                            </ul>
                            }
                        </button>
                    </div>
                    <div className={cls.item}>
                        <div className={cls.labelWrapper}>
                            <span>Объекты</span>
                        </div>
                        <button className={`${cls.roles} ${cls.objectsBtn}`} onClick={handleShowObjectsList}>
                            {memberForm.objects.length==0 ?<span>Выберите объект</span>
                            :<div className={cls.objectsListItems}>
                                {memberForm.objects.map((id)=>
                                    <div key={id} onClick={(e)=>handleRemoveObject(e, id)}>
                                        <span>
                                        {objects.data.data.find(item=>item.id == id)?.display_name}</span>
                                        <CloseCircleIcon />
                                    </div>    
                                    )
                                }
                            </div>
                            }
                            <ChevronDropDownIcon />
                            {objectsList && 
                            <ul className={cls.dropDown} ref={objectsListRef}>
                                {objects.data.data.map((object)=>(
                                    <li key={object.id} onClick={(e)=>handleSelectObject(e, object.id)}>
                                        {object.display_name}
                                    </li>
                                ))}
                            </ul>
                            }
                        </button>
                    </div>
                </div>
                <div className={cls.footer}>
                    {!id  && 
                    <button className={cls.actionBtn} onClick={handleAddMember}>
                        <span>Добавить сотрудника</span>
                    </button>
                    }
                    {isEdit && 
                    <div className={cls.editBtns}>
                        <button onClick={onClose}>
                            Отмена
                        </button>
                        <button onClick={handleEditMember}>
                            Сохранить
                        </button>
                    </div>
                    }

                </div>
            </div>
            {snackBarText && (
                <SnackBar
                    text={snackBarText}
                    onClose={() => setSnackBarText(null)}
                />
            )}
            {success && <SuccessModal phone={memberForm.phone}/>}
        </div>
    )
}