
import cls from './Title.module.css'

type TitleProps = {
    size?: 'sm' | 'md' | 'lg' | 'l'  | 'xl' ;
    as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6',
    children: React.ReactNode;
    className?: string
}

export default function Title({
    size = 'md',
    as: Tag = 'h2', 
    children, 
    className
}: TitleProps){
    return(
        <Tag className={`${cls.title} ${cls[size]} ${className ?? ""}`}
        >
            {children}
        </Tag>
    )
}