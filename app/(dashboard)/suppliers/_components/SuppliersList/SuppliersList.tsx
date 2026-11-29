import type { Supplier } from '../../suppliers.types'
import EmptyList from '../EmptyList'
import SupplierItem from '../SupplierItem'
import cls from './SuppliersList.module.css'

type suppliersProps = {
    suppliers: Supplier[],
    isLoading: boolean
}

export default function SuppliersList({suppliers, isLoading}: suppliersProps){
    console.log('suppliers', suppliers)
    if (isLoading) return <span>Загрузка....</span>
    return(
        <div className={cls.suppliersList}>
            {suppliers.map((supplier)=>(
                <SupplierItem key={supplier.id} item={supplier}/>
            ))}
            {suppliers.length == 0 && <EmptyList />}
        </div>
    )
}