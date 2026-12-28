'use client'
import { useAuthStore } from "@/stores/useAuthStore";

import DeliveriesContent from "../DeliveriesContent";
import SupplierDeliveriesContent from "../SupplierDeliveriesContent";

export default function DeliveriesPageContent(){

    const side = useAuthStore(state => state.user?.side);

    return(
        <>
        {side == 'buyer' && <DeliveriesContent />}
        {side == 'supplier' && <SupplierDeliveriesContent />}
        </>

    )
}