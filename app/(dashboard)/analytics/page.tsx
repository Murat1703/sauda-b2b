///export const instant = false;
import { Metadata } from "next";
import AnalyticsWrapper from "./_components/AnalyticsWrappper";
import Title from "@/components/shared/ui/Title";
import cls from './page.module.css'
import AnalyticsContent from "./_components/AnalyticsContent";

export const metadata: Metadata = {
  title: "Sauda B2B - Аналитика",
  description: "Аналитика и все цифры",
};
export default function Analytics() {
  return (
    <div>
        <AnalyticsWrapper>
          <AnalyticsContent />
        </AnalyticsWrapper>
    </div>
  );
}
