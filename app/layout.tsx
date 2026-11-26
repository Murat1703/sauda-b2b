import type { Metadata } from "next";
import '../components/shared/styles/globals.css'

export const metadata: Metadata = {
  title: "Sauda B2B",
  description: "Система для закупщиков и согласований сделок",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" cz-shortcut-listen="true">
      <body cz-shortcut-listen="true">{children}</body>
    </html>
  );
}
