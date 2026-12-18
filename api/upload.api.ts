import { api } from '@/components/shared/api/client';



export const uploadApi = {
    async uploadFile(file:File) {
        const formData = new FormData();
        formData.append('file', file);

        const response = await api.post(
            `/procurement/uploads`,
            formData
        );
        return response.data;
    },
};