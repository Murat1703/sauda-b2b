import { api } from "@/components/shared/api/client";
import type { BuyerDashboardResponse } from "@/components/modules/types/dashboard.buyer.types";


export const dashboardApi = {
    async getBuyerDashboard(signal?: AbortSignal) {
        const { data } = await api.get<BuyerDashboardResponse>(
            '/procurement/dashboard',
            { signal }
        );

        return data;
    }
};