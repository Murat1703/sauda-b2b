import { api } from "@/components/shared/api/client";
import type { BuyerDashboardResponse } from "@/components/modules/types/dashboard.buyer.types";
import { DashBoardSupplierResponse } from "@/components/modules/types/dashboard.supplier.types";


type UploadImageResponse = {
    id: string;
    collection: string | null;
    created_at: string;
    mime: string;
    name: string;
    size: number;
    url: string;
};

type uploadContent = {
    file: UploadImageResponse
}

export const dashboardApi = {
    async getBuyerDashboard(signal?: AbortSignal) {
        const { data } = await api.get<BuyerDashboardResponse>(
            '/procurement/dashboard',
            { signal }
        );

        return data;
    },
    async upload(file: File): Promise<uploadContent> {
        const formData = new FormData();

        formData.append('file', file);

        const { data } = await api.post<uploadContent>(
            '/procurement/uploads',
            formData
        );

        return data;
    },
    async updateAvatar(file: File) {
        const uploaded = await dashboardApi.upload(file);
        console.log('updated - ', uploaded);

        const { data } = await api.patch('/procurement/me/profile', {
            avatar_url: uploaded?.file.url
        });

        return data;
    },
    async getSupplierDashBoard(signal?:AbortSignal){
        const { data } = await api.get<DashBoardSupplierResponse>(
            '/procurement/dashboard',
            { signal }
        );

        return data;
    }
};