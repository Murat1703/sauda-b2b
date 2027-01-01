import React from 'react'
import cls from './RfqsDrawerDetails.module.css'

type Props = {
    children: React.ReactNode
}

export default function RfqsDrawerDetails({children}:Props){
    return(
        <div className={cls.detailsWrapper}>
            {children}
        </div>
    )
}