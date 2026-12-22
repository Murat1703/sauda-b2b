'use client'

import { ChevronDropDownIcon, CloseIcon } from "@/components/shared/ui/icons";
import cls  from "./ApprovalRfqModalReject.module.css";
import Title from "@/components/shared/ui/Title";
import { useState } from "react";
import { useApprovals } from "@/components/modules/hooks/useApprovals";
import SnackBar from "@/components/shared/ui/SnackBar/SnackBar";
import { isAxiosError } from "axios";

type Props ={
    id: number,
    number: string,
    onClose: () => void
}
export default function ApprovalRfqModalReject({id,number,onClose}:Props){

    const [reasonText, setReasonText] = useState('Дублирование запроса');

    const reasonsList = ['Запрос не корректный', 'Дулирование запроса', 'Ошибка', 'Другое']

    const [showList, setShowList] = useState(false)
    const [showSnackBar, setShowSnackBar] = useState(false)
    const [snackBarText, setSnackBarText] = useState('Ошибка')

    const {rejectApproval} = useApprovals()

    const handleShowList = () =>{
        setShowList(true)
    }
    const handleCloseList = () =>{
        setShowList(false)
    }

    const handleShowSnackBar = () =>{
        setShowSnackBar(true)
    }
    const handleCloseSnackBar = () =>{
        setShowSnackBar(false)
    }

    const handleReasonText = (text:string) => {
        setReasonText(text)
        handleCloseList();
    }

    const handleReject = () =>{
        rejectApproval.mutate(
            {
                id,
                rejectParams: {
                    reason_text: reasonText
                }
            },
            {
                onSuccess: () => {
                },
                onError: (error) =>
                {
                    if (isAxiosError<{ message: string }>(error)) {
                        setSnackBarText(
                            error.response?.data?.message ?? error.message
                        );
                        handleShowSnackBar()
                    } else {
                        setSnackBarText(error.message);
                    }

                }
            }
        );
    }

    return(
        <>
        <div className={cls.modalRejectWrapper} onClick={onClose}>
            <div className={cls.modalRejectInner} onClick={(e)=>e.stopPropagation()}>
                <div className={cls.headerBlock}>
                    <button onClick={onClose}>
                        <CloseIcon />
                    </button>
                </div>
                <div className={cls.content}>
                    <div className={cls.titleBlock}>
                        <Title as="h3" size="md">
                            Подтвердите отклонение
                        </Title>
                        <span>Вы уверены, что хотите отклонить<br/>заявку {number}?</span>
                    </div>
                    <div className={cls.reasonBlock} >
                        <div className={cls.reasonBlockTop}>
                            <span>Причина отклонения</span>
                            <button className={cls.reasonListBtn} onClick={handleShowList}>
                                <span>{reasonText}</span>
                                <ChevronDropDownIcon />
                            </button>
                        </div>
                        {showList && 
                        <ul className={cls.reasonsListWrapper}>
                            {reasonsList.map((reason, index)=>(
                                <li key={index} onClick={()=>handleReasonText(reason)}>{reason}</li>
                            ))}
                        </ul>
                        }
                    </div>
                </div>
                <div className={cls.actions}>
                    <button onClick={handleReject}>
                        <span>Отклонить</span>
                    </button>
                    <button onClick={onClose}>
                        <span>Вернуться назад</span>
                    </button>
                </div>
            </div>
        </div>
        {showSnackBar && <SnackBar text={snackBarText} onClose={handleCloseSnackBar}/>}
        </>
    )
}