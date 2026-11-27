import cls from './CategoryBadge.module.css'

type categoryBadgeProps = {
    category: string
}

export default function CategoryBadge({category}: categoryBadgeProps){
    return(
        <span className={cls.badge}>{category}</span>
    )
}