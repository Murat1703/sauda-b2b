
'use client'
import { useAuthStore } from "@/stores/useAuthStore";
import DashboardSupplier from "../DashboardSupplier";
import DashboardBuyer from "../DashboardBuyer";

export default function Dashboard(){

    const side = useAuthStore(state => state.user?.side);

    if (!side){
        return <span>Загрузка...</span>
    }

    switch (side) {
        case 'buyer':
            return <DashboardBuyer />;

        case 'supplier':
            return <DashboardSupplier />;

        default:
            return null;
    }

}