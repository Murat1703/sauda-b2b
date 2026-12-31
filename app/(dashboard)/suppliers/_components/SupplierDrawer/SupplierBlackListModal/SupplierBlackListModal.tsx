import { ChevronDropDownIcon, CloseIcon } from '@/components/shared/ui/icons';
import cls from './SupplierBlackListModal.module.css'
import Title from '@/components/shared/ui/Title';
import Button from '@/components/shared/ui/Button';
import { useState } from 'react';
import { useBlackListSupplier, useSuppliers } from '@/components/modules/hooks/useSuppliers';
import { SupplierBlackListReasonParams } from '../../../suppliers.types';
import type { Supplier, SupplierInfo } from '../../../suppliers.types';
import { useDictionaries } from '@/components/modules/hooks/useDictionaries';
import SnackBar from '@/components/shared/ui/SnackBar/SnackBar';
type Props = {
    supplier: SupplierInfo,
    onClose: ()=>void;
}


export default function SupplierBlackListModal ({supplier, onClose}:Props) {

    const [showList, setShowList] = useState(false);
    const [reason, setReason] = useState('Недобросовестный поставщик');

    const {dictionaries} = useDictionaries();

    const [reasonText, setReasonText] = useState('')
    const [snackBarText, setSnackBarText] = useState<string | null>(null)
    const handleShowList = () =>{
        setShowList(true)
    }

    const {blackListSupplier} = useBlackListSupplier(supplier.id);

    if (dictionaries.isLoading) return <span>Загрузка...</span>
    if (dictionaries.isError) return <span>{dictionaries.error.message}</span>
    if (!dictionaries.data) return 

    const list = [    ...(dictionaries.data?.reasons.blacklist ?? []),
    {
        id: -1,
        context: 'blacklist',
        name: 'Другое',
    }]


    const handleSelectReason = (reason:string) =>{
        setReason(reason);
        setShowList(false)
    }

    const handleError = (supplier:SupplierInfo) => {
        window.alert(`Поставщик: ${supplier.name} уже в черном списке `)
    }

    
    const handleAddToBlackList = (id:number) => {
        blackListSupplier.mutate({
            id, 
            params: {
                reason_text: reason=='Другое'? reasonText: reason
            }, 
        }, {
            onSuccess: ()=>{
                setSnackBarText('Поставщик добавлен в ЧС');
                setTimeout(onClose, 3000)
            }
        })

    } 

    const handleCloseSnackBar = ()=>{setSnackBarText(null)}

    console.log(snackBarText)

    return(
        <div className={cls.supplierBlackListModalWrapper} onClick={onClose}>
            <div className={cls.modalContent} onClick={(e)=>e.stopPropagation()}>
                <div className={cls.modalHeader}>
                    <button onClick={onClose}>
                        <CloseIcon />
                    </button>
                </div>
                <div className={cls.modalContentInner}>
                    <div className={cls.questionBlock}>
                        <div>
                            <Title as='h3' size='lg'>
                                Добавить в черный список
                            </Title>
                            <span>Вы уверены, что хотите добавить поставщика ТОО «Стройтех Пик Алматы» <br/>в ЧС? После добавления, поставщик больше не увидит заявки от вашей компании. </span>

                        </div>
                        <div className={cls.reasonList}>
                            <span>Причина добавления в ЧС</span>
                            <div className={cls.reasonListBtn} onClick={handleShowList}>
                                <span>{reason}</span>
                                <button>
                                    <ChevronDropDownIcon />
                                </button>
                                {showList==true && 
                                <ul className={cls.reasonListContent} onClick={(e)=>e.stopPropagation()}>
                                    {list.map((item, index)=>
                                        <li key={index} onClick={()=>handleSelectReason(item.name)}>
                                            {item.name}
                                        </li>
                                    )}
                                </ul>}
                            </div>
                                {reason == 'Другое' && 
                                <input 
                                    type='text'
                                    placeholder='Причина добавления в ЧС *' className={cls.customReason}
                                    required
                                    value={reasonText}
                                    onChange={(e)=>setReasonText(e.target.value)}
                                />}

                        </div>
                    </div>
                </div>
                <div className={cls.modalButtons}>
                    <Button className={cls.blackListBtn} onClick={!supplier.is_blacklisted? ()=>handleAddToBlackList(supplier.id): ()=>handleError(supplier)}>
                        Добавить в черный список
                    </Button>
                    <Button className={cls.blackListBackBtn} onClick={onClose}>
                        Вернуться назад
                    </Button>
                </div>
            </div>
            {snackBarText!==null && <SnackBar text={snackBarText} onClose={handleCloseSnackBar}/>}
        </div>
    )
}
