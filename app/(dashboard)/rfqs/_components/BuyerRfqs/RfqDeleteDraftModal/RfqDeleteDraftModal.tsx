import { CloseIcon } from '@/components/shared/ui/icons'
import cls from './RfqDelteDraftModal.module.css'
import Title from '@/components/shared/ui/Title'
import { useDeleteDrafts } from '@/components/modules/hooks/useRfqs'


type Props = {
    id:number,
    onClose: ()=>void
}
export default function RfqDeleteDraftModal({id, onClose}:Props){

    const {deleteDraft} = useDeleteDrafts()

    return(
        <div className={cls.modalWrapper} onClick={onClose}>
            <div className={cls.modalInner} onClick={(e)=>e.stopPropagation()}>
                <div className={cls.header}>
                    <button onClick={onClose}>
                        <CloseIcon />
                    </button>
                </div>
                <div className={cls.content}>
                    <div className={cls.title}>
                        <Title as='h4' size='md'>
                            Подтвердите удаление
                        </Title>
                        <span>Вы уверены что хотите <br/>удалить черновик?</span>
                    </div>
                </div>
                <div className={cls.buttons}>
                    <button onClick={()=>{
                        deleteDraft.mutate(id,
                        {onSuccess: ()=>onClose()}
                    )}}>
                        Удалить
                    </button>
                    <button onClick={onClose}>
                        Вернуться назад
                    </button>
                </div>
            </div>
        </div>
    )
}