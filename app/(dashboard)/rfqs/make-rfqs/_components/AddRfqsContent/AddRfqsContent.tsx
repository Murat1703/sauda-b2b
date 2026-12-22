

'use client'

import { ArrowBackIcon } from '@/components/shared/ui/icons'
import cls from './AddRfqsContent.module.css'
import Link from 'next/link'
import Title from '@/components/shared/ui/Title'
import AddRfqsInfo from './AddRfqsInfo'
import {useForm, FormProvider, FieldPath} from 'react-hook-form';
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
import { useCreateRfqs, useSubmitRfq } from '@/components/modules/hooks/useRfqs'
import SnackBar from '@/components/shared/ui/SnackBar/SnackBar'
import { useState } from 'react'
import { useDictionaries } from '@/components/modules/hooks/useDictionaries'
import { isAxiosError } from 'axios';
import type { Error } from '@/components/modules/types/error.types'

type Props = {
    rfqId?: number,
    initialValues?:RfqsDraft;
}
export default function AddRfqsContent({rfqId, initialValues}:Props){

    const {dictionaries} = useDictionaries();

    const {user} = useAuthStore();
    const [isOpenSnackBar, setIsOpenSnackBar] = useState(false)
    const [text, SetText] = useState('')

    const isEdit = rfqId != null;

    const methods = useForm<RfqsDraft>({
        defaultValues: initialValues ?? {
            title: '',
            category_ids: [],
            object_id: null,
            summary_mode: 'fixed_day',
            summary_days: null,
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
            payment_mode: 'supplier_offers',
            payment_term: null,
            payment_term_id: null,
            attachment_ids: [],
            delivery_mode: 'supplier'
       }
    })
    const {createRfq} = useCreateRfqs();

    const {submitRfq} = useSubmitRfq()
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
    if (dictionaries.isLoading)return <span>Загрузка...</span>
    if (dictionaries.isError) return <span>{dictionaries.error.message}</span>
    if (!dictionaries.data) return 

    const handleToDraft = (data: RfqsDraft) => {
        createRfq.mutate(data,
            {
                onSuccess: ()=>{
                    handleToOpenSnackBar('Создан черновик');
                },
                onError: (error) =>{
                    if (isAxiosError<Error>(error)) {
                        const response = error.response?.data;

                        if (response?.errors) {
                            Object.entries(response.errors).forEach(([field, messages]) => {
                                methods.setError(field as FieldPath<RfqsDraft>, {
                                    type: 'server',
                                    message: messages[0]
                                });
                            });

                            handleToOpenSnackBar('Проверьте заполнение полей');
                            return;
                        }
                    }

                    handleToOpenSnackBar(error.message);

                }
            }
        )


    };    

    const handleToSubmitRfq = async (data: RfqsDraft) => {
        try {
            let id = rfqId;

            if (id == null) {
                const response = await createRfq.mutateAsync(data);
                console.log(response)
                id = response.rfq.id;
            }

            if (id == null) {
                throw new Error('Не удалось получить ID заявки');
            }

            const response = await submitRfq.mutateAsync({
                id,
                body: data
            });

            handleToOpenSnackBar('Заявка успешно отправлена');

            console.log(response);

        } catch (error) {
            handleToOpenSnackBar(
                error instanceof Error
                    ? error.message
                    : 'Возникла ошибка'
            );
        }
    };    

    return(
        <>
        <FormProvider {...methods}>
            <form onSubmit={methods.handleSubmit(handleToSubmitRfq)}>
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
                            <Link href={`/rfqs`} type='button'>
                                <span>Отмена</span>
                            </Link>
                            <button type='button' onClick={()=>handleToDraft(methods.getValues())}>
                                <span>Сохранить черновик</span>
                            </button>
                            <button type="submit" onClick={()=>handleToSubmitRfq}>
                                <span>Опубликовать</span>
                            </button>
                        </div>
                    </div>
                    <div className={cls.contentInfo}>
                        <AddRfqsInfo />
                        <AddRfqsRules document_types={dictionaries.data.document_types} rfq_type={dictionaries.data.rfq_types}/>
                        <AddRfqsContacts user={user}/>
                        <AddRfqsTable />
                        <AddRfqsDelivery />
                        <AddRfqsPayment paymentTermsList={dictionaries.data.payment_terms}/>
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