

'use client'

import { ArrowBackIcon } from '@/components/shared/ui/icons'
import cls from './AddRfqsContent.module.css'
import Link from 'next/link'
import Title from '@/components/shared/ui/Title'
import AddRfqsInfo from './AddRfqsInfo'
import {useForm, FormProvider} from 'react-hook-form';
import type { RfqsDraft } from '@/components/modules/types/rfq-form.types'
import { useObjects } from '@/components/modules/hooks/useObjects'
import AddRfqsRules from './AddRfqsRules'
import AddRfqsContacts from './AddRfqsContacts'
import AddRfqsTable from './AddRfqsTable'
import AddRfqsDelivery from './AddRfqsDelivery'
import AddRfqsPayment from './AddRfqsPayment'
import AddRfqsFiles from './AddRfqsFiles'
import AddRfqsApproval from './AddRfqsApproval'
import { useAuthStore } from '@/stores/useAuthStore'
import { useCreateRfqs } from '@/components/modules/hooks/useRfqs'
import SnackBar from '@/components/shared/ui/SnackBar/SnackBar'
import { useState } from 'react'

type Props = {
    rfqId?: number,
    initialValues?:RfqsDraft;
}
export default function AddRfqsContent({rfqId, initialValues}:Props){

    const {user} = useAuthStore();
    const [isOpenSnackBar, setIsOpenSnackBar] = useState(false)
    const [text, SetText] = useState('')

    const isEdit = rfqId != null;

    const methods = useForm<RfqsDraft>({
        defaultValues: initialValues?? {
            title: '',
            category_ids: [],
            object_id: null,
            summary_mode: 'fixed_day',
            budget: null, 
            contact_email: null,
            items: [{
                name: '',
                model: '',
                brand: null,
                quantity: 1,
                unit_id: 1

            }],
            delivery_until: '',
            attachment_ids: []
       }
    })
    const {createRfq} = useCreateRfqs();
    const {objects} = useObjects();

    const handleToCloseSnackBar = () =>{
        setIsOpenSnackBar(false)
    }
    const handleToOpenSnackBar = (text:string) =>{
        setIsOpenSnackBar(true);
        SetText(text)
    }

    if (objects.isLoading) return <span>Загрузка...</span>
    if (objects.isError) return <span>{objects.error.message}</span>
    if (!objects.data) return 


    const handleToDraft = (data: RfqsDraft) => {
        console.log('Готовая заявка:', data);
        createRfq.mutate(
            data,{
                onSuccess: ()=>{
                    handleToOpenSnackBar('Создан черновик');
                },
                onError: () =>{
                    handleToOpenSnackBar(createRfq.error?.message ?? 'Возникла ошибка');
                }
            }
        )
    };    
    

    return(
        <>
        <FormProvider {...methods}>
            <form onSubmit={methods.handleSubmit(handleToDraft)}>
                <div className={cls.pageContent}>
                    <div className={cls.titleBlock}>
                        <div className={cls.left}>
                            <Link href={'/rfqs'}>
                                <ArrowBackIcon />
                            </Link>
                            <Title as='h2' size='l'>
                                {isEdit ? 
                                'Редактирование черновика'
                                : 'Создание заявки'}
                            </Title>
                        </div>
                        <div className={cls.buttons}>
                            <button type='button'>
                                <span>Отмена</span>
                            </button>
                            <button onClick={()=>handleToDraft}>
                                <span>Сохранить черновик</span>
                            </button>
                            <button type="button">
                                <span>Опубликовать</span>
                            </button>
                        </div>
                    </div>
                    <div className={cls.contentInfo}>
                        <AddRfqsInfo />
                        <AddRfqsRules />
                        <AddRfqsContacts user={user}/>
                        <AddRfqsTable />
                        <AddRfqsDelivery />
                        <AddRfqsPayment />
                        <AddRfqsFiles />
                        <AddRfqsApproval user={user}/>
                    </div>
                </div>
            </form>
        </FormProvider>
        {isOpenSnackBar && <SnackBar text={text} onClose={handleToCloseSnackBar}/>}
        </>
    )
}