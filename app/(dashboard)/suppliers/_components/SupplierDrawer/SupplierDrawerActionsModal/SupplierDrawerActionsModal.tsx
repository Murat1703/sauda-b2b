import { CancelIcon, HistoryIcon } from '@/components/shared/ui/icons'
import cls from './SupplierDrawerActionsModal.module.css'
import { useRef } from 'react'
import { useClickOutside } from '@/components/modules/hooks/useClickOutside'


type Props = {
    onClose: ()=>void, 
    setShowBlackListModal: ()=>void
}
export default function SupplierDrawerActionsModal({setShowBlackListModal,onClose}:Props){
    const ref = useRef<HTMLDivElement>(null);
    useClickOutside(ref, onClose);

    const handleOnShowBlackList = (e:React.MouseEvent<HTMLDivElement>) =>{
        e.stopPropagation();
        setShowBlackListModal();
        onClose();
    }

    return(
        <div className={cls.actionsModal} ref={ref}>
            <div>
                <HistoryIcon />
                <span>Журнал событий</span>
            </div>
            <div onClick={(e)=>handleOnShowBlackList(e)}>
                <CancelIcon />
                <span>Добавить в черный список</span>
            </div>
        </div>
    )
}