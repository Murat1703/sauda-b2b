import Dashboard from './_components/Dashboard';
import cls from './DashboardPage.module.css'

///export const instant = false;


export default function DashboardPage() {
  return (
    <div className={cls.dashBoardPage}>
        <Dashboard/>
    </div>
  );
}
