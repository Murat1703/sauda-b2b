///export const instant = false;
import { Metadata } from "next";
import DealsPageContent from "./_components/DealsPageContent";

export const metadata: Metadata = {
  title: "Sauda B2B - Cделки",
  description: "Список сделок",
};
export default function Deals() {
  return (
    <DealsPageContent />
  );
}
