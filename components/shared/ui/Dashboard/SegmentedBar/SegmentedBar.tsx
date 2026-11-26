import cls from './SegmentedBar.module.css'

export type Segment = {
    label: string | undefined;
    value: number | undefined;
    color: string;
};

export type SegmentedBarProps = {
    segments: Segment[];
};


export default function SegmentedBar({segments}:SegmentedBarProps) {

    const total = segments.reduce(
        (sum, segment) => sum + segment.value, 0
    );

    return(
        <div className={cls.segmentedBar}>
            {total > 0 && segments
                .filter(segment => segment.value > 0)
                .map(segment => (
                    <span
                        key={segment.label}
                        className={cls.segment}
                        style={{
                            flex: segment.value,
                            backgroundColor: segment.color
                        }}
                        title={`${segment.label}: ${segment.value}`}
                    />
                ))
            }
        </div>
    )
}