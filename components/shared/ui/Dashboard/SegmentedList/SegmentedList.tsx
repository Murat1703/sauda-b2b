import type { Segment, SegmentedBarProps } from "../SegmentedBar/SegmentedBar"
import cls from './SegmentedList.module.css'

export default function SegmentedList({segments}: SegmentedBarProps){
    return(
        <ul className={cls.barLegendsList}>
            {segments.map((segment, index)=>(
                <li key={index}>
                    <div>
                        <span style={{background: segment.color}}></span>
                        <span>{segment.label}</span>
                    </div>
                    <span>{segment.value}</span>
                </li>

            ))}
        </ul>
    )
}
