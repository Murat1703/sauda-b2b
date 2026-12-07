import { useRfqsItemResonses } from "@/components/modules/hooks/useRfqs"
import cls from './RfqsDrawerResponses.module.css'
import { formatNumber } from "@/components/shared/lib/counts/formatNumber"
import Button from "@/components/shared/ui/Button"
import {  ChevronDropDownIcon, CompareWhiteIcon, MessageIcon, StarIcon } from "@/components/shared/ui/icons"
import StatusBadge from "@/components/shared/ui/StatusBadge"
import Image from "next/image"
import { useResponses } from "@/components/modules/hooks/useResponses"
import { useState } from "react"
import Title from "@/components/shared/ui/Title"
import { formatDateTime } from "@/components/shared/lib/date/formatDateTime"
import RfqsDrawerResponseDetails from "./RfqsDrawerResponseDetails"
import RfqsComparison from "../RfqsComparison"

type Props = {
    id: number,
}
export default function RfqsDrawerResponses({id}:Props){
    const {
        rfqsItemResponses: 
        {
            data,
            isLoading, 
            isError, 
            error
    }} = useRfqsItemResonses(id) 

    const [responseId, setResponseId] = useState<number | null>(null);
    const [showComparison, setShowComparison] = useState(false);

    const {
        response: {
            data: responseData,
            isLoading: responseIsLoading,
            isError: responseIsError
        }
    } = useResponses(responseId)

    if (!data) return
    if (isLoading) return <span>Загрузка откликов....</span>
    if (isError) return <span>{error.message}</span>

    console.log(data)


    const handleShowResponseDetails = (id:number) => {
        setResponseId(id)
    }

    const handleShowComparison = () => {
        setShowComparison(true)
    }

    const handleCloseComparison = () => {
        setShowComparison(false)
    }

    return(
        <>
        <div className={cls.content}>
            <div className={cls.responseTabHeader}>
                <div>
                    <span>Общий бюджет на заявку</span>
                    <span>{formatNumber(data.budget)} ₸</span>
                </div>
                <Button onClick={handleShowComparison}>
                    <CompareWhiteIcon />
                    <span>Сравнительный анализ откликов</span>
                </Button>
            </div>
            {data?.responses.map((item)=>(
                <div key={item.id} className={cls.responsesItemContent}>
                    <div className={cls.responseItem}>
                        <StatusBadge status={item.status}/>
                        <div className={cls.responsesData}>
                            <div className={cls.responsesDataInfo}>
                                <div className={cls.logoWrapper}>
                                    {item.supplier.logo_url !== null && 
                                    <Image 
                                        src={item.supplier.logo_url}
                                        width={32}
                                        height={32}
                                        alt={item.supplier.name}
                                    />}
                                </div>
                                <div className={cls.supplierTitle}>
                                    <span>{item.supplier.name}</span>
                                    <div className={cls.supplierRating}>
                                        <StarIcon />
                                        <span>Рейтинг</span>
                                        <span>{item.supplier.rating ? item.supplier.rating : "Не указан"}</span>
                                    </div>
                                </div>
                                <div className={cls.itemCounts}>
                                    <div className={cls.supplierCount}>
                                        <span>Кол-во товаров</span>
                                        <span>{item.items_count}/{item.rfq_items_count}</span>
                                    </div>
                                    <div className={`${cls.supplierCount} ${cls.supplierPrice}`}>
                                        <span>С учетом доставки</span>
                                        <span>{formatNumber(item.total)} ₸</span>
                                    </div>

                                </div>
                            </div>
                            <div className={cls.supplierActions}>
                                <button>
                                    <MessageIcon/>
                                </button>
                                <button onClick={()=>handleShowResponseDetails(item.id)}>
                                    <ChevronDropDownIcon/>
                                </button>
                            </div>
                        </div>
                    </div>
                    {responseData?.response.id == item.id && 
                        <RfqsDrawerResponseDetails responseItem={responseData.response}/>
                    }
                </div>
            ))}
        </div>
        {showComparison && 
        <RfqsComparison id={id} onClose={handleCloseComparison}/>}
        </>
    )
}