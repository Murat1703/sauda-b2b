import type { Supplier } from '../../suppliers.types'
import SupplierItem from '../SupplierItem'
import cls from './SuppliersList.module.css'

type suppliersProps = {
    suppliers: Supplier[]
}

export default function SuppliersList({suppliers}: suppliersProps){
    console.log('suppliers', suppliers)
    return(
        <div className={cls.suppliersList}>
            {suppliers.map((supplier)=>(
                <SupplierItem key={supplier.id} item={supplier}/>
            ))}
        </div>
    )
}