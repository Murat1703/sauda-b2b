
import cls from './Drawer.module.css'

type DrawerProps= {
    onClose: ()=>void, 
    children: React.ReactNode
}
export default function Drawer({onClose, children}:DrawerProps){
    return(
        <div className={cls.drawerWrapper} onClick={onClose}>
            <div className={cls.drawerContent} onClick={(e)=>e.stopPropagation()}>
                {children}
            </div>
        </div>
    )
}