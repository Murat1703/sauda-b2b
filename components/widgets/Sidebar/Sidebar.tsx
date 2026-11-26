import cls from './Sidebar.module.css'
import SidebarNav from './SidebarNav'

export default function Sidebar(){
    return(
        <aside className={cls.sidebar}>
            <SidebarNav />
        </aside>
    )
}