import { Metadata } from "next";
import AnalyticsWrapper from "./_components/AnalyticsWrappper";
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
