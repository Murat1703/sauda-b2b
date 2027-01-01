import { ChevronDropDownIcon, CloseIcon } from '@/components/shared/ui/icons'
import cls from './RfqsDrawerResposnseCancel.module.css'
import { useClickOutside } from '@/components/modules/hooks/useClickOutside'
import { useRef, useState } from 'react'
import { useDictionaries } from '@/components/modules/hooks/useDictionaries'
import Title from '@/components/shared/ui/Title'
import { ResponseItem } from '@/components/modules/types/responses.types'
import DropDownMenu from '@/components/shared/ui/DropDownMenu/DropDownMenu'
import { useCancelResponseItem } from '@/components/modules/hooks/useResponses'
import SnackBar from '@/components/shared/ui/SnackBar/SnackBar'

type Props = {
    responseItem: ResponseItem,
    onClose: () =>void,
}

export default function RfqsDrawerResposnseCancel({responseItem, onClose}:Props){
    const ref = useRef<HTMLDivElement>(null)
    const [showRejectsList, setShowRejectsList] = useState(false)
    const [rejectReason, setRejectReason] = useState<string | null>(null)
    const [snackBarText, setSnackBartext] = useState<string | null>(null)
    useClickOutside(ref, onClose);
    const {dictionaries} = useDictionaries();
    const {cancelResponse} = useCancelResponseItem()

    console.log(responseItem)

    if (dictionaries.isLoading) return <span>Загрузка справочников...</span>
    if (dictionaries.isError) return <span>{dictionaries.error.message}</span>
    if (!dictionaries.data) return

    console.log(dictionaries.data)

    const handleSetReject = (reject:string)=>{
        setRejectReason(reject)
        setShowRejectsList(false)
    }

    const handleCancelResponse = (id:number, text: string) =>{

        if (text == null) return;
        cancelResponse.mutate(
            {id, text: {
                reason_text: text
            }},
            {onSuccess: ()=>setSnackBartext('Отклик успешно отклонен')}
        )
    }

    return(
        <div className={cls.responseCancelModal} >
            <div className={cls.modalInner} ref={ref}>
                <div className={cls.header}>
                    <button onClick={onClose}>
                        <CloseIcon/>
                    </button>
                </div>
                <div className={cls.content}>
                    <div className={cls.title}>
                        <Title as='h3' size='lg'>Потвердите отклонение</Title>
                        <span>Вы уверены, что хотите отклонить <br/>отклик №{responseItem.id}?</span>
                    </div>
                    <div className={cls.reasonWrapper}>
                        <div>
                            <span>Приччина отклонения</span>
                        </div>
                        <button onClick={()=>setShowRejectsList(true)}>
                            <span>{rejectReason ?? 'Выберите причину'} </span>
                            <ChevronDropDownIcon />
                            {showRejectsList && 
                            <DropDownMenu rfq_rejects={dictionaries.data.reasons.rfq_reject} onClose={()=>setShowRejectsList(false)} setRejectItem={handleSetReject}/> }
                        </button>
                    </div>
                </div>
                <div className={cls.buttons}>
                    <button onClick={rejectReason ? ()=>handleCancelResponse(responseItem.id, rejectReason): ()=>console.log('Выберите приччину')}>Отклонить</button>
                    <button onClick={onClose}>Вернуться назад</button>
                </div>
            </div>
            {snackBarText && <SnackBar text={snackBarText} onClose={()=>setSnackBartext(null)}/>}
        </div>
    )
}
