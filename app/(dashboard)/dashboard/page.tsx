import Dashboard from './_components/Dashboard';
import cls from './DashboardPage.module.css'
import { Metadata } from 'next';


export const metadata: Metadata = {
  title: "Sauda B2B - Dashboard",
  description: "Dashboard для отображения основных показателей вашего бизнеса"
};


export default function DashboardPage() {
  return (
    <div className={cls.dashBoardPage}>
        <Dashboard/>
    </div>
  );
}
