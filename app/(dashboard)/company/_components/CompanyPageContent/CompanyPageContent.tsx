'use client'
import Title from '@/components/shared/ui/Title'
import cls from './CompanyPageContent.module.css'
import { useCompany, useEditCompany } from '@/components/modules/hooks/useCompany'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import type { CompanyItem } from '@/components/modules/types/company.types'
import { useRef } from 'react'
import { getApiError } from '@/components/shared/api/errrors'
import SnackBar from '@/components/shared/ui/SnackBar/SnackBar'

export type CompanyForm = Pick<
    CompanyItem,
    | 'name'
    | 'bin'
    | 'legal_address'
    | 'actual_address'
    | 'about'
    | 'iban'
    | 'bank_name'
    | 'bik'
    | 'owner_name'
    | 'phone'
    | 'whatsapp'
    | 'email'
    | 'work_schedule'
>;
export default function CompanyPageContent(){

    const {company} = useCompany(); 
    const {editCompany} = useEditCompany();
    const [companyForm, setCompanyForm] = useState<CompanyForm>({
        name: company.data?.company.name ?? '',
        bin: '',
        legal_address: '',
        actual_address: '',
        about: '',
        iban: '',
        bank_name: '',
        bik: '',
        owner_name: '',
        phone: '',
        whatsapp: '',
        email: '',
        work_schedule: ''        
    })

    const [snackBarText, setSnackBarText] = useState<string |null>(null)

    const companyData = company.data?.company;
    const initializedId = useRef<number | null>(null);

    useEffect(() => {
        if (!companyData || initializedId.current === companyData.id) return;

        initializedId.current = companyData.id;

        setCompanyForm({
            name: companyData.name ?? '',
            bin: companyData.bin ?? '',
            legal_address: companyData.legal_address ?? '',
            actual_address: companyData.actual_address ?? '',
            about: companyData.about ?? 'Не указано',
            iban: companyData.iban ?? '',
            bank_name: companyData.bank_name ?? '',
            bik: companyData.bik ?? '',
            owner_name: companyData.owner_name ?? '',
            phone: companyData.phone ?? '',
            whatsapp: companyData.whatsapp ?? '',
            email: companyData.email ?? '',
            work_schedule: companyData.work_schedule ?? ''
        });
    }, [companyData]);


    if (company.isLoading) return <span>Загрузка...</span>
    if (company.isError) return <span>{company.error.message}</span>
    if (!company.data) return 

    const handleChange = <key extends keyof CompanyForm>(
        key: key,
        value: CompanyForm[key]
    ) => {
        setCompanyForm(prev => ({
            ...prev,
            [key]: value
        }));
    };

    const handleEditSave = () =>{
        editCompany.mutate( {params: companyForm}, {
            onSuccess: ()=>setSnackBarText('Данные успешно сохранены'),
            onError: (error)=>setSnackBarText(getApiError(error))
        })
    }

    console.log(company.data)

    return(
        <div className={cls.companyPage}>
            <div className={cls.titleBlock}>
                <Title as='h2' size='xl'>
                    Профиль компании
                </Title>
                <div className={cls.companyBtns}>
                    <button>Отмена</button>
                    <button onClick={handleEditSave}>Сохранить</button>
                </div>
            </div>
            <div className={cls.content}>
                <div className={cls.contentItem}>
                    <Title as='h4' size='md'>
                        Основная информация
                    </Title>
                    <div className={cls.infoCard}>
                        <div className={cls.logoWrapper}>
                            <div>
                                <span className={cls.labelText}>
                                    Логотип*
                                </span>
                                <div className={cls.logoImgWrapper}>
                                    {company.data.company.logo_url && <Image src={company.data.company.logo_url} alt={company.data.company.name} width={104} height={104} />}
                                </div>
                            </div>
                            <button>
                                Изменить
                            </button>
                        </div>
                        <div className={cls.infoDataItems}>
                            <div className={cls.infoDataItem}>
                                <div className={cls.infoDataItemTop}>
                                    <div>
                                        <span className={cls.labelText}>Наименование компании</span>
                                        <span className={cls.labelText}>*</span>
                                    </div>
                                    <span className={cls.labelText}>0 / 200</span>
                                </div>
                                <input 
                                    className={cls.inputContent} 
                                    value={companyForm.name}
                                    onChange={(e)=>handleChange('name', e.target.value)}
                                />
                            </div>
                            <div className={cls.infoDataItem}>
                                <div className={cls.infoDataItemTop}>
                                    <div>
                                        <span className={cls.labelText}>БИН</span>
                                        <span className={cls.labelText}>*</span>
                                    </div>
                                </div>
                                <input 
                                    className={cls.inputContent} 
                                    value={companyForm.name}
                                    onChange={(e)=>handleChange('bin', e.target.value)}
                                />
                            </div>
                            <div className={cls.infoDataItem}>
                                <div className={cls.infoDataItemTop}>
                                    <div>
                                        <span className={cls.labelText}>Юридический адрес</span>
                                        <span className={cls.labelText}>*</span>
                                    </div>
                                </div>
                                <input 
                                    className={cls.inputContent} 
                                    value={companyForm.legal_address ?? ''}
                                    onChange={(e)=>handleChange('legal_address', e.target.value)}
                                />
                            </div>
                            <div className={cls.infoDataItem}>
                                <div className={cls.infoDataItemTop}>
                                    <div>
                                        <span className={cls.labelText}>Фактический адрес</span>
                                        <span className={cls.labelText}>*</span>
                                    </div>
                                </div>
                                <input 
                                    className={cls.inputContent} 
                                    value={companyForm.actual_address ?? ''}
                                    onChange={(e)=>handleChange('actual_address', e.target.value)}
                                />
                            </div>
                            <div className={cls.infoDataItem}>
                                <div className={cls.infoDataItemTop}>
                                    <div>
                                        <span className={cls.labelText}>О компании</span>
                                        <span className={cls.labelText}>*</span>
                                    </div>
                                </div>
                                <input 
                                    className={cls.inputContent} 
                                    value={companyForm.about ?? ''}
                                    onChange={(e)=>handleChange('about', e.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <div className={cls.contentItem}>
                    <Title as='h4' size='md'>
                        Банковские реквизиты
                    </Title>
                    <div className={cls.infoDataItems}>
                        <div className={cls.infoDataItem}>
                            <div className={cls.infoDataItemTop}>
                                <div>
                                    <span className={cls.labelText}>IBAN</span>
                                    <span className={cls.labelText}>*</span>
                                </div>
                            </div>
                            <input 
                                className={cls.inputContent} 
                                value={companyForm.iban ?? ''}
                                onChange={(e)=>handleChange('iban', e.target.value)}
                            />
                        </div>
                        <div className={cls.infoDataItem}>
                            <div className={cls.infoDataItemTop}>
                                <div>
                                    <span className={cls.labelText}>Наим. банка</span>
                                    <span className={cls.labelText}>*</span>
                                </div>
                            </div>
                            <input 
                                className={cls.inputContent} 
                                value={companyForm.bank_name ?? ''}
                                onChange={(e)=>handleChange('bank_name', e.target.value)}
                            />
                        </div>
                        <div className={cls.infoDataItem}>
                            <div className={cls.infoDataItemTop}>
                                <div>
                                    <span className={cls.labelText}>БИК</span>
                                    <span className={cls.labelText}>*</span>
                                </div>
                            </div>
                            <input 
                                className={cls.inputContent} 
                                value={companyForm.bik ?? ''}
                                onChange={(e)=>handleChange('bik', e.target.value)}
                            />
                        </div>
                        <div className={cls.infoDataItem}>
                            <div className={cls.infoDataItemTop}>
                                <div>
                                    <span className={cls.labelText}>ФИО владельца</span>
                                    <span className={cls.labelText}>*</span>
                                </div>
                            </div>
                            <input 
                                className={cls.inputContent}
                                value={companyForm.owner_name ?? ''}
                                onChange={(e)=>handleChange('owner_name', e.target.value)}
                            />
                        </div>
                    </div>
                </div>
                <div className={cls.contentItem}>
                    <Title as='h4' size='md'>
                        Контактные данные
                    </Title>
                    <div className={cls.infoDataItems}>
                        <div className={cls.infoDataItem}>
                            <div className={cls.infoDataItemTop}>
                                <div>
                                    <span className={cls.labelText}>Телефон</span>
                                    <span className={cls.labelText}>*</span>
                                </div>
                            </div>
                            <input 
                                className={cls.inputContent} 
                                value={company.data.company.phone?? ''}
                                onChange={(e)=>handleChange('phone', e.target.value)}
                            />
                        </div>
                        <div className={cls.infoDataItem}>
                            <div className={cls.infoDataItemTop}>
                                <div>
                                    <span className={cls.labelText}>WhatsApp</span>
                                    <span className={cls.labelText}>*</span>
                                </div>
                            </div>
                            <input 
                                className={cls.inputContent} 
                                value={company.data.company.whatsapp ?? ''}
                                onChange={(e)=>handleChange('whatsapp', e.target.value)}
                            />
                        </div>
                        <div className={cls.infoDataItem}>
                            <div className={cls.infoDataItemTop}>
                                <div>
                                    <span className={cls.labelText}>Эл. почта</span>
                                    <span className={cls.labelText}>*</span>
                                </div>
                            </div>
                            <input 
                                className={cls.inputContent} 
                                value={company.data.company.email ?? 'Не указан'}
                                onChange={(e)=>handleChange('email', e.target.value)}
                            />
                        </div>
                        <div className={cls.infoDataItem}>
                            <div className={cls.infoDataItemTop}>
                                <div>
                                    <span className={cls.labelText}>График работы</span>
                                    <span className={cls.labelText}>*</span>
                                </div>
                            </div>
                            <input 
                                className={cls.inputContent} 
                                value={company.data.company.work_schedule ?? ''}
                                onChange={(e)=>handleChange('work_schedule', e.target.value)}
                            />
                        </div>
                    </div>
                </div>
            </div>
            {snackBarText && <SnackBar text={snackBarText} onClose={()=>setSnackBarText(null)}/>}
        </div>
    )
}