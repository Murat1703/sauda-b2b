import cls from "./FilterTags.module.css"

type Props = {
    children: React.ReactNode
}
export default function FilterTags({children}: Props){
    return (
        <div className={cls.filterTags}>
            {children}
        </div>
    )
}