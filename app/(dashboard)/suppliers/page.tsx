
import cls from './SuppliersPage.module.css'
import { Metadata } from 'next';
import SupplierPageContent from './_components/SupplierPageContent/SupplierPageContent';

export const metadata: Metadata = {
  title: "Sauda B2B - Поставщики",
  description: "Список поставщиков с кем вы работаете"
};

export default function Suppliers() {


  return (
    <div className={cls.suppliersPage}>
      <SupplierPageContent />
    </div>
  );
}
