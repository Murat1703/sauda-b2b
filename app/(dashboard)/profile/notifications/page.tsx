import Title from "@/components/shared/ui/Title";
import NotificationsContent from "./_components/NotificationsContent/NotificationsContent";
import cls from './NotificationsPage.module.css'
import NotificationsList from "./_components/NotificationsList";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Мой профиль - уведомления",
  description: "Мои уведомления",
};


export default function NotificationsPage() {
  return (
    <div className={cls.page}>
        <NotificationsContent>
            <div className={cls.notificationsPageTitle}>
                <Title as="h1" size="xl">
                    Уведомления
                </Title>
            </div>
            <NotificationsList />
        </NotificationsContent>
    </div>
  );
}
