import cls from './PageContent.module.css'

type pageProps = {
    children: React.ReactNode
}

export default function PageContent({children}:pageProps){
    return(
        <div className={cls.pageContent}>
            {children}
        </div>
    )
}