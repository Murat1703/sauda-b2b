///export const instant = false;
import RfqsContent from "./_components/BuyerRfqs/RfqsContent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sauda B2B - Заявки",
  description: "Список заявок и возможность создания заявки",
};

export default function Rfqs() {
  return (
    <RfqsContent />
  );
}
