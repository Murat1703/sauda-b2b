import cls from './SupplierItem.module.css'
import type { Supplier } from '../../suppliers.types'
import { StarIcon } from '@/components/shared/ui/icons'

type suppplierItemProps = {
    item: Supplier
}

export default function SupplierItem({item}: suppplierItemProps){
    return(
        <div className={cls.supplierItem}>
            <div className={cls.supplierInfo}>
                <div className={cls.supplierInfoTitle}>
                    <div className={cls.supplierInfoLogo}></div>
                    <div className={cls.supplierInfoCompany}>
                        <span>{item.number}</span>
                        <span>{item.name}</span>
                        <div className={cls.itemRating}>
                            <div>
                                <StarIcon />
                                <span>{item.rating ? item.rating : 'Без рейтинга'}</span>
                            </div>
                            <div>{item.delivery_regions.map((item, index)=>(<span key={index}>{item}</span>))}</div>
                        </div>
                    </div>
                </div>
                <div className={cls.supplierInfoCategories}></div>
            </div>
            <div></div>
        </div>
    )
}